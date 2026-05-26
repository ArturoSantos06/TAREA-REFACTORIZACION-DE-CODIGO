## Problemas encontrados

- El componente original mezclaba todo en un solo archivo: estado, efectos, lógica y JSX
- Había `useEffect` innecesarios para valores que se podían calcular directo
- Se repetían bloques de UI para usuarios, productos, órdenes, notificaciones y botones
- Los cálculos pesados se ejecutaban en cada render
- El archivo era difícil de leer y de mantener

## Decisiones de diseño tomadas

- Separé el componente grande en componentes más pequeños y con una sola responsabilidad
- Dejé el archivo original deshabilitado como referencia, pero sin usarlo en la app
- Usé `useMemo` para los cálculos pesados de usuarios y productos
- Mantengo la misma interfaz

## Antes / Después

### Antes

- Un solo componente con demasiadas tareas.
- Mucho JSX repetido.
- `useEffect` para cosas que no lo necesitaban.
- Cálculos pesados en cada render.

### Después

- Componentes separados: `UsersSection`, `ProductsSection`, `OrdersSection`, `NotificationsSection`, `ModalSection` y `ActionsSection`.
- Código más ordenado y fácil de explicar.
- Valores derivados calculados directo en el componente principal.
- Cálculos pesados memorizados con `useMemo`.

## Ejemplos concretos

- Antes: `fullName` se guardaba en estado y se actualizaba con un efecto.
- Después: `fullName` se calcula usando `search`.

- Antes: el mismo bloque de botones se repetía tres veces.
- Después: se reutiliza `ActionsSection`.

- Antes: la lógica de usuarios, productos y órdenes estaba mezclada en un solo return.
- Después: cada sección vive en su propio componente.
