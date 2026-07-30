# Mis gastos

App web minimalista para registrar gastos diarios, semanales y mensuales. Sin base de datos ni cuentas: todo se guarda en `localStorage` del navegador.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- Recharts (gráfica de tendencia)
- date-fns (agrupación por día/semana/mes)

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en dist/
npm run lint
```

## Funcionalidad

- Registrar gastos con monto, fecha, categoría y nota.
- Vista Diario / Semanal / Mensual con total, número de registros y promedio.
- Gráfica de tendencia de los últimos 7 días, semanas o meses.
- Desglose por categoría con porcentaje del total.
- Exportar a JSON o CSV, importar desde JSON y borrar todo.

## Deploy

Es un sitio estático: `npm run build` y publicar `dist/` en Vercel, Netlify o GitHub Pages.
