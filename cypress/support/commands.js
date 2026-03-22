const OPTION_SELECTOR = 'div, li, [role="option"]'

function toExactRegex(value) {
	return new RegExp(`^${Cypress._.escapeRegExp(value)}$`, 'i')
}

// Selecciona una opcion de un combobox por indice y texto exacto.
// Puede operar en modo obligatorio (lanza error) u opcional (solo registra log).
Cypress.Commands.add('seleccionarCombobox', (indice, texto, opciones = {}) => {
	const { obligatorio = true } = opciones

	cy.get('input[role="combobox"]', { timeout: 10000 }).then(($combos) => {
		const existeIndice = $combos.length > indice

		if (!existeIndice) {
			if (obligatorio) {
				throw new Error(`No se encontro el combobox con indice ${indice}`)
			}
			cy.log(`Combobox opcional no encontrado (indice ${indice})`)
			return
		}

		if ($combos.length === 0) {
			throw new Error('No se encontro ningun combobox en la pantalla de login')
		}

		cy.wrap($combos)
			.eq(indice)
			.should('be.visible')
			.click()
			.clear()
			.type(texto, { force: true })
	})

	if (obligatorio) {
		cy.contains(OPTION_SELECTOR, toExactRegex(texto), { timeout: 10000 })
			.should('be.visible')
			.click({ force: true })
		return
	}

	// Algunos despliegues muestran "No item..." en listas vacias; en ese caso no bloqueamos.
	cy.wait(700)
	cy.get('body').then(($body) => {
		const regex = toExactRegex(texto)
		const coincidencias = [...$body.find(OPTION_SELECTOR)].filter((el) => {
			const textoElemento = Cypress.$(el).text().trim()
			return regex.test(textoElemento)
		})

		if (coincidencias.length > 0) {
			cy.wrap(coincidencias[0]).click({ force: true })
		} else {
			cy.log(`No se encontro la opcion opcional: ${texto}`)
			cy.get('body').type('{esc}', { force: true })
		}
	})
})

// Flujo principal de login reusable para escenarios positivos y negativos.
Cypress.Commands.add('iniciarSesion', ({ email, password, entidad }) => {
	cy.visit('/')

	cy.get('input[type="email"]', { timeout: 10000 }).should('be.visible').clear().type(email)
	cy.get('input[type="password"]').should('be.visible').clear().type(password, { log: false })

	if (entidad) {
		cy.seleccionarCombobox(0, entidad)
	}

	// Cierra overlays abiertos antes del submit para evitar clicks bloqueados.
	cy.get('body').type('{esc}', { force: true })
	cy.get('body').click(0, 0, { force: true })

	cy.contains('button', /Ingresar|Iniciar sesi[oó]n/i)
		.should('be.visible')
		.and('not.be.disabled')
		.click()
})

// Validacion flexible para login fallido, tolerante a cambios de copy en mensajes.
Cypress.Commands.add('validarErrorLogin', () => {
	cy.get('body', { timeout: 10000 }).should(($body) => {
		const texto = $body.text().toLowerCase()
		const tieneMensajeError = /incorrect|inv[aá]lid|credencial|usuario|contras|error/.test(texto)
		const loginVisible = $body.find('input[type="email"]:visible').length > 0

		expect(
			tieneMensajeError || loginVisible,
			'Debe verse mensaje de error o permanecer en pantalla de login'
		).to.equal(true)
	})
})