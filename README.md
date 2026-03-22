# Automatizacion de Login - QA Aleep

## Objetivo
Automatizar el flujo de inicio de sesion en `https://qa.aleerp.com/` usando Cypress, validando:
- Login exitoso con usuarios candidatos.
- Login fallido con credenciales invalidas.
- Seleccion de entidad `Test Zone`.

## Estructura
- `cypress/e2e/login.cy.js`: Casos de prueba de login.
- `cypress/support/commands.js`: Comandos custom reutilizables.
- `cypress/fixtures/usuarios.json`: Datos de prueba.
- `cypress.config.js`: Configuracion global (baseUrl).
- `package.json`: Scripts de ejecucion.

## Casos cubiertos
1. Login exitoso con `qa.candidate01@sinergia.com`.
2. Login exitoso con `qa.candidate02@sinergia.com`.
3. Login fallido con usuario invalido.

## Carateristicas importantes
- Datos de prueba centralizados en fixture.
- Reutilizacion mediante comandos custom (`iniciarSesion`, `seleccionarCombobox`, `validarErrorLogin`).
- Selectores y aserciones mas robustas para reducir falsos positivos.
- Scripts de ejecucion listos en `package.json`.

## Ejecucion
Instalar dependencias:

```bash
npm install
```

Abrir Cypress:

```bash
npm run cy:open
```

Ejecutar en headless:

```bash
npm run test:e2e
```
