# Biblioteca

**Guarda tus mejores prompts y vuelve a usarlos desde la web o dentro de ChatGPT.**

Biblioteca reúne prompts y skills de la comunidad y te da un espacio privado para organizar tus propios recursos. Conecta tu cuenta de Google en ambos lugares para tener la misma biblioteca a mano cuando la necesites.

[Explorar el catálogo público](https://biblioteca.browns.studio/) · [Brief para marketing](docs/brief-marketing.md)

## Cómo funciona

1. **Encuentra o crea un prompt.** Explora ejemplos del catálogo o guarda un prompt propio en Mi Biblioteca.
2. **Conecta Biblioteca con ChatGPT.** Usa la misma cuenta de Google que en la web.
3. **Recupera tu prompt en un chat nuevo.** Pide «Abre Mi Biblioteca» y busca el título que guardaste.

```mermaid
flowchart LR
    Web["Guarda un prompt en la web"] --> Google["Conecta el mismo Google en ChatGPT"]
    Google --> Chat["Abre Mi Biblioteca en un chat nuevo"]
```

La biblioteca privada y la conexión con ChatGPT se están probando en un piloto por invitación. El catálogo público está disponible en la web.

## Planes previstos

| | Gratis | Pro |
|---|---|---|
| Precio | US$0 | US$2,99 al mes, precio objetivo |
| Prompts privados | Hasta 3 guardados | Sin límite de cantidad |
| Longitud por prompt | Hasta 2.500 caracteres | Hasta 10.000 caracteres |
| Experiencia | Biblioteca personal en web y ChatGPT | Organización ampliada, grupos de trabajo en la web e historial de versiones |

El cupo Gratis y el cambio de plan están validados en QA. El registro gratuito permanente y el cobro real siguen pendientes de lanzamiento.

## Ofertas y promociones

| Oferta | Estado |
|---|---|
| **Pro de regalo por 30 días** | Piloto por invitación. Código de un solo uso, sin tarjeta. Validado en web y ChatGPT en QA. |
| **Regalos de 90 y 180 días** | Planificados para futuras campañas. Pendientes de validar antes de ofrecerlos. |
| **Descuentos de 1, 3 o 6 meses** | Planificados. Al terminar la promoción se aplica la tarifa normal. En modo de prueba se validó un primer pago de US$1 y una renovación a US$2,99. Los demás precios y condiciones están por definir. |
| **Referidos y plan de estudiantes** | En exploración. Beneficios, requisitos y fechas por definir. |

## Qué estamos construyendo

- **Disponible en la web pública:** catálogo de prompts y skills con ejemplos.
- **Validado en QA:** inicio con Google, biblioteca compartida entre web y ChatGPT, cupo Gratis, remixes privados, skills guardadas, grupos de trabajo en la web y regreso a Gratis conservando los prompts.
- **Piloto por invitación:** comprobar con usuarios nuevos que puedan conectar, recuperar un prompt y canjear un regalo sin ayuda.
- **En desarrollo o planificación:** Loops para tareas repetibles, guías para escribir prompts más claros y flujos para crear sin cuenta o trasladar un borrador por QR. Su disponibilidad pública está pendiente.

El [brief para marketing](docs/brief-marketing.md) reúne la audiencia inicial, los mensajes del piloto y las métricas para decidir qué presentar después.

---

## Referencia técnica

- Login con Google mediante Firebase Auth.
- Biblioteca personal de prompts con favoritos, carpetas, etiquetas y busqueda.
- Explorar por tarea, tipo, herramienta compatible y creador, con muestras de entrada y resultado.
- Fichas compartibles `/recurso/prompt/:id` y `/recurso/skill/:id`, sin leer entregables al explorar.
- Borradores privados, postulaciones inmutables y revisión exclusiva del fundador.
- Nueva versión pendiente sin alterar la publicación aprobada, rechazo con motivo y retirada por el autor.
- Descarga de `SKILL.md` o acceso a su carpeta GitHub pública fijada a un commit.
- Remixes privados con atribución y skills guardadas por versión en Mi Biblioteca.
- Enlaces heredados resueltos solo a publicaciones aprobadas; los recursos sin ficha muestran «no disponible».
- Relleno interactivo de variables `{{variable}}`.
- Exportacion de prompts como Markdown o mediante dialogo de impresion/PDF.
- Asistente IA para crear u optimizar prompts usando Gemini desde el backend Express.

## Stack

- React 19 + Vite 6
- TypeScript
- Tailwind CSS 4
- Firebase Auth + Firestore
- Express + `@google/genai`

## Configuracion local

1. Instala dependencias:

```bash
npm ci
```

2. Crea `.env.local` a partir de `.env.example` y configura:

```bash
GEMINI_API_KEY="tu_api_key"
GEMINI_MODEL="gemini-3.5-flash"
APP_URL="http://localhost:3000"
```

3. Revisa `firebase-applet-config.json` y habilita Google Auth en Firebase.

4. Ejecuta la app:

```bash
npm run dev
```

La aplicacion queda disponible en `http://localhost:3000`.

## Scripts

- `npm run dev`: levanta Express con Vite en modo middleware.
- `npm run lint`: corre TypeScript sin emitir archivos.
- `npm run build`: genera el frontend y empaqueta el servidor en `dist/server.mjs`.
- `npm run start`: ejecuta el build de produccion.
- `npm run qa`: ejecuta lint y build, el QA obligatorio actual.
- `npm run smoke:vercel -- <url>`: valida home y rutas compartibles, y exige `401` en la API IA sin token.
- `npm run test:unit`: valida catálogo, Agent Skills y rutas.
- `npm run test:rules`: ejecuta pruebas de aislamiento y aprobación con Firestore Emulator; requiere JDK 21.

## QA y Vercel

- El flujo principal de QA funcional vive en `QA_VERCEL.md`.
- Vercel Preview valida la app desplegada, incluyendo frontend, rutas API, Firebase Auth, Firestore y Gemini.
- CI exige tipos, build, pruebas unitarias y reglas en emulador con JDK 21.
- El modelo, las condiciones de aprobación y el lanzamiento coordinado están documentados en [docs/catalog-rollout.md](docs/catalog-rollout.md). No se publican recursos anteriores automáticamente.

## Comprobación local del catálogo

Con JDK 21 y dos terminales, usa el proyecto aislado `demo-biblioteca`:

```bash
npx firebase emulators:start --config firebase.emulators.json --project demo-biblioteca --only firestore,auth
```

En `.env.local`, configura `VITE_FIREBASE_EMULATORS=true` y ejecuta `npm run dev`. Luego prepara las cuentas y dos fichas ficticias:

```bash
npx tsx scripts/seed-catalog-emulator.ts
```

El seed solo acepta localhost en 8080/9099 y nunca modifica producción. Las cuentas `creador@biblioteca.test` y `fundador@biblioteca.test` permiten comprobar publicación y revisión. El modo emulador está limitado al servidor de desarrollo; no se activa en builds de producción.

## Notas de continuidad

- Las reglas de Firestore viven en `firestore.rules`.
- Los prompts semilla estan en `src/data/founderPrompts.ts` y se re-exportan desde `src/data.ts`.
- La UI principal esta concentrada en `src/App.tsx`; conviene extraer hooks y componentes antes de sumar flujos grandes.
- El backend IA esta en `server.ts` y usa `GEMINI_MODEL` para evitar hardcodear cambios de modelo.
