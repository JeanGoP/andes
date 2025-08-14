# 📁 GUÍA PARA ORGANIZAR IMÁGENES DESDE GOOGLE DRIVE

## 🔗 Enlace del Google Drive
https://drive.google.com/drive/folders/1Y8dstZ_c3nEwlKszJP4oQy-tiSm9wAf1?usp=drive_link

## 📋 ESTRUCTURA DE CARPETAS Y MAPEO POR MODELO

### 🔄 CARPETAS "360 [MODELO]" → Vista 360° (6 imágenes, excepto Hunk 150 XT = 5)

| Carpeta en Google Drive | Modelo en Sistema | Imágenes a Importar | Estado |
|------------------------|-------------------|-------------------|--------|
| `360 ECO 100` | ECO 100 | 6 imágenes numeradas | ⏳ Pendiente |
| `360 ECO T` | ECO T | 6 imágenes numeradas | ⏳ Pendiente |
| `360 ECO DELUXE` | ECO DELUXE | 6 imágenes numeradas | ⏳ Pendiente |
| `360 ECO DELUXE CLÁSICA` | ECO DELUXE CLÁSICA | 6 imágenes numeradas | ✅ **COMPLETADO** |
| `360 SPLENDOR XPRO` | SPLENDOR XPRO | 6 imágenes numeradas | ⏳ Pendiente |
| `360 IGNITOR 5S` | IGNITOR 5S | 6 imágenes numeradas | ⏳ Pendiente |
| `360 HUNK 125R` | HUNK 125R | 6 imágenes numeradas | ⏳ Pendiente |
| `360 HUNK 150 XT` | HUNK 150 XT | **5 imágenes** (no 6) | ⏳ Pendiente |
| `360 HUNK 160R` | HUNK 160R | 6 imágenes numeradas | ⏳ Pendiente |
| `360 HUNK 160R 4V` | HUNK 160R 4V | 6 imágenes numeradas | ⏳ Pendiente |
| `360 XPULSE 200 4V` | XPULSE 200 4V | 6 imágenes numeradas | ⏳ Pendiente |
| `360 XPULSE RALLY` | XPULSE RALLY | 6 imágenes numeradas | ⏳ Pendiente |
| `360 DASH 125 FI` | DASH 125 FI | 6 imágenes numeradas | ⏳ Pendiente |

### 🎨 CARPETAS "[MODELO] colores" → Variantes de color adicionales

| Carpeta en Google Drive | Modelo en Sistema | Colores a Agregar | Estado |
|------------------------|-------------------|------------------|--------|
| `ECO 100 colores` | ECO 100 | Retro | ⏳ Pendiente |
| `ECO T colores` | ECO T | Color alternativo | ⏳ Pendiente |
| `ECO DELUXE colores` | ECO DELUXE | Lila, Rojo, Edición Especial | ⏳ Pendiente |
| `ECO DELUXE CLÁSICA colores` | ECO DELUXE CLÁSICA | Negro/Púrpura | ⏳ Pendiente |
| `SPLENDOR XPRO colores` | SPLENDOR XPRO | Azul, Amarillo | ⏳ Pendiente |
| `IGNITOR 5S colores` | IGNITOR 5S | Azul | ⏳ Pendiente |
| `IGNITOR XTECH colores` | IGNITOR XTECH | Lima | ⏳ Pendiente |
| `HUNK 125R colores` | HUNK 125R | Negro, Azul | ⏳ Pendiente |
| `HUNK 150 XT colores` | HUNK 150 XT | Negro | ⏳ Pendiente |
| `HUNK 160R colores` | HUNK 160R | Remix G, Remix Z, Remix B, Negro, Blanco, Azul | ⏳ Pendiente |
| `HUNK 160R 4V colores` | HUNK 160R 4V | Lima, Gris | ⏳ Pendiente |
| `XPULSE 200 4V colores` | XPULSE 200 4V | Blanco | ⏳ Pendiente |
| `DASH 125 FI colores` | DASH 125 FI | Lima | ⏳ Pendiente |

### 🖼️ CARPETAS SOLO "[MODELO]" → Solo imagen principal estática

| Carpeta en Google Drive | Modelo en Sistema | Tipo | Estado |
|------------------------|-------------------|------|--------|
| `Eco T` | ECO T | Imagen principal única | ⏳ Pendiente |
| `Xpulse 200 Pro 4V` | XPULSE 200 PRO 4V | Imagen principal única | ⏳ Pendiente |

## 🔧 INSTRUCCIONES PARA IMPLEMENTACIÓN

### 1. **Subir las imágenes al proyecto**
Cuando tengas acceso a las imágenes del Google Drive:
1. Descargar cada carpeta del Google Drive
2. Subir las imágenes al proyecto usando Figma Make
3. Copiar las URLs `figma:asset/[ID]` generadas

### 2. **Reemplazar imports en ModelPage.tsx**
Buscar los comentarios que comienzan con `// TODO:` y reemplazar con las URLs reales:

```typescript
// Ejemplo para ECO 100:
// Reemplazar esto:
import eco100_360_1 from 'figma:asset/[URL-360-ECO-100-1]'

// Con esto:
import eco100_360_1 from 'figma:asset/abc123def456...'
```

### 3. **Actualizar configuración de modelos**
En cada modelo, reemplazar las referencias temporales:

```typescript
// Ejemplo para ECO 100:
'ECO 100': {
  has360: true,
  images360: [
    eco100_360_1, eco100_360_2, eco100_360_3, 
    eco100_360_4, eco100_360_5, eco100_360_6 // URLs reales
  ],
  colors: [
    {
      id: 'rojo-negro-360',
      name: 'Rojo/Negro',
      image: eco100_360_1, // URL real
      has360: true
    },
    {
      id: 'retro',
      name: 'Retro',
      image: eco100_retro, // URL real desde "ECO 100 colores"
      has360: false
    }
  ]
}
```

### 4. **Casos especiales**

#### HUNK 150 XT (Solo 5 imágenes)
```typescript
'HUNK 150 XT': {
  has360: true,
  images360: [
    hunk150xt_360_1, hunk150xt_360_2, hunk150xt_360_3, 
    hunk150xt_360_4, hunk150xt_360_5 // SOLO 5, no 6
  ]
}
```

#### ECO T y XPULSE 200 PRO 4V (Solo imagen estática)
```typescript
'ECO T': {
  has360: false, // Cambiar a false
  colors: [
    {
      id: 'principal',
      name: 'Color Principal',
      image: ecoT_main, // URL de carpeta "Eco T"
      has360: false
    }
  ]
}
```

## ✅ VERIFICACIÓN FINAL

Después de la implementación, verificar:

1. **360° funcional**: Todos los modelos con vista 360° deben tener slider operativo
2. **Colores correctos**: Cada color debe mostrar su imagen correspondiente
3. **Imágenes únicas**: No debe haber imágenes repetidas entre modelos
4. **Responsive**: Funcionamiento correcto en móvil y desktop
5. **HUNK 160R**: Verificar nombres sin paréntesis (Remix G, Remix Z, Remix B)

## 📊 RESUMEN FINAL

- **Total modelos**: 15
- **Modelos con 360°**: 13 (ECO DELUXE CLÁSICA ya completado)
- **Modelos solo estáticos**: 2 (ECO T, XPULSE 200 PRO 4V)
- **Caso especial**: HUNK 150 XT (5 imágenes en lugar de 6)
- **Colores Remix corregidos**: HUNK 160R sin descripciones en paréntesis

---

📝 **NOTA**: Esta guía debe seguirse paso a paso para garantizar la correcta organización de todas las imágenes según la estructura del Google Drive proporcionada.