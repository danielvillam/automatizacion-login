const datosLogin = require('../fixtures/usuarios.json')

describe('Login - QA Aleep', () => {
  // Escenarios positivos parametrizados para los dos usuarios entregados en la prueba.
  datosLogin.usuariosValidos.forEach((usuario) => {
    it(`Login exitoso - ${usuario.email}`, () => {
      cy.iniciarSesion({
        email: usuario.email,
        password: usuario.password,
        entidad: datosLogin.entidad,
      })

      // El criterio funcional de exito es no visualizar error de autenticacion.
      cy.contains(/incorrect|incorrecto|inv[aá]lido|credenciales/i).should('not.exist')
    })
  })

  // Escenario negativo con validacion robusta ante cambios de texto en UI.
  it('Login fallido - credenciales invalidas', () => {
    cy.iniciarSesion({
      email: datosLogin.usuarioInvalido.email,
      password: datosLogin.usuarioInvalido.password,
      entidad: datosLogin.entidad,
    })

    cy.validarErrorLogin()
    cy.get('input[type="email"]').should('be.visible')
  })
})