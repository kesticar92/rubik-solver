# Despliegue y publicación

## Repositorio GitHub

```bash
git clone https://github.com/kesticar92/rubik-solver.git
cd rubik-solver
npm install
```

## Expo Go (desarrollo)

No requiere credenciales. Solo `npm start` y escanear el QR.

## EAS Build (APK / IPA)

### 1. Cuenta Expo

1. Crear cuenta en [expo.dev](https://expo.dev).
2. `npm install -g eas-cli`
3. `eas login`

### 2. Vincular proyecto

```bash
eas init
```

Esto añade `extra.eas.projectId` en `app.json`.

### 3. Builds

| Perfil | Uso | Comando |
|--------|-----|---------|
| preview | APK Android interno | `npm run build:preview:android` |
| preview | iOS interno | `npm run build:preview:ios` |
| production | Tiendas | `npm run build:production` |

### 4. Identificadores

Configurados en `app.json`:

- iOS: `com.danielanupan.rubiksolver`
- Android: `com.danielanupan.rubiksolver`

### 5. Submit a tiendas

```bash
eas submit --platform android
eas submit --platform ios
```

Requiere cuentas de Google Play Console y Apple Developer.

## Variables de entorno

El proyecto **no requiere** `.env` para funcionar en desarrollo. Si añades APIs futuras, usa `.env.local` (ignorado por git) y documenta en `.env.example`.

## CI (opcional)

Ejemplo GitHub Actions:

```yaml
- run: npm ci
- run: npm test
- run: npm run typecheck
```
