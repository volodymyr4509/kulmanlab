---
title: "Compartir — Envía un enlace que abre una copia de tu dibujo mediante Google Drive"
description: "La ventana Compartir guarda el dibujo en tu Google Drive y crea un enlace. Cualquiera con el enlace abre una copia propia en KulmanLab, sin iniciar sesión, y tu dibujo nunca cambia."
keywords: [compartir dibujo CAD, compartir enlace DXF, compartir dibujo en línea, compartir CAD con Google Drive, enviar archivo CAD con enlace, compartir KulmanLab, ver dibujo CAD con enlace, compartir con enlace]
group: file
order: 5
---

# Compartir

El comando `Compartir` crea un enlace al dibujo actual. Activa **Compartir con enlace** y KulmanLab guarda el dibujo en tu Google Drive y te da un enlace; quien lo abre obtiene **una copia propia** en su navegador, sin iniciar sesión. Nada de lo que cambie llega a tu dibujo.

## Cómo compartir un dibujo

1. Haz clic en **Compartir con Google Drive** en la parte superior derecha de la pantalla, o escribe `Compartir` en el terminal. Se abre la ventana **Compartir**.
2. Activa **Compartir con enlace**. La primera vez, Google abre una ventana de inicio de sesión que pide acceso a los archivos que KulmanLab guarda en tu Drive.
3. KulmanLab guarda el dibujo y muestra el enlace. Haz clic en **Copiar** y envíaselo a quien deba ver el dibujo.

Cierra la ventana con la ✕, haciendo clic fuera de ella o con `Escape`. El enlace sigue funcionando después de cerrarla.

## Qué muestra la ventana

- **El dibujo.** Su nombre de archivo, con el recuento de sus **Objetos**, **Capas** y **Presentaciones** y su **Tamaño**, para que veas qué se comparte.
- **Compartir con enlace.** El interruptor. Desactivado, el dibujo no se comparte. Activado, cualquiera con el enlace puede abrir una copia.
- **Una breve explicación.** El dibujo se guarda como archivo en la carpeta KulmanLab de tu Google Drive, y KulmanLab solo ve los archivos que guardó allí él mismo. Las personas abren el enlace en KulmanLab sin iniciar sesión, cada una recibe una copia propia, y si desactivas el enlace o borras el archivo, el enlace deja de abrir el dibujo.
- **El estado de sincronización y el enlace,** una vez activado (más abajo).

## Mantener el enlace al día

Un enlace abre el dibujo **tal como estaba en la última sincronización**, no como está ahora. Con el enlace activado, la ventana dice *Sincronizado con Google Drive* con la hora, y compara el archivo con tu dibujo por su contenido:

| Mensaje | Significado |
|---|---|
| El enlace abre el dibujo tal como está ahora. | No ha cambiado nada desde la última sincronización. |
| El dibujo ha cambiado desde entonces. Sincroniza para compartir los cambios. | Lo has editado. El botón **Sincronizar ahora** pasa a ser el resaltado. |

Haz clic en **Sincronizar ahora** para guardar el dibujo otra vez en el mismo archivo de Drive. El enlace en sí nunca cambia.

El archivo es un JSON del dibujo, el mismo que [Export Manager](../export-manager/) escribe en Drive cuando exportas ese dibujo como JSON, así que exportar allí también actualiza lo que abre el enlace.

## Lo que ve la otra persona

Al abrir el enlace se carga KulmanLab, se lee el archivo de Drive y se guarda como un **dibujo nuevo en su propio navegador**. El terminal le dice: *Se abrió <archivo>, compartido contigo: es tu propia copia en este navegador y el original no cambia.* La barra de direcciones vuelve a la dirección propia de la aplicación, y el dibujo se guarda en su [File Manager](../file-manager/) como cualquier otro.

Un enlace pegado en una pestaña donde KulmanLab ya está abierto abre el dibujo allí también. Si el enlace se desactivó o el archivo se borró, aparece un aviso, *El dibujo compartido ya no se puede abrir*, y se abre su dibujo más reciente como de costumbre. Si falla su conexión, el aviso le dice que la revise y vuelva a abrir el enlace.

## Dejar de compartir

Desactiva **Compartir con enlace** o borra el archivo de tu Google Drive. El enlace deja de abrir el dibujo. Las copias que otros ya hicieron siguen siendo suyas.

## Cuando falla al compartir

| Mensaje | Qué hacer |
|---|---|
| Google no permitió un enlace público para este archivo | Las cuentas de trabajo y de centros educativos suelen bloquear compartir fuera de la organización. Usa una cuenta personal, o [exporta](../export-manager/) el archivo y envíalo. |
| No se permitió el acceso a Google Drive | Cerraste o rechazaste la ventana de Google. Vuelve a activar el interruptor y permite el acceso. |
| Se bloqueó la ventana de inicio de sesión de Google | Permite las ventanas emergentes para el sitio y vuelve a intentarlo. |

## Conviene saber

- El archivo en Drive queda como **cualquiera con el enlace puede ver**. Comparte el enlace solo con quienes deban ver el dibujo.
- Compartir necesita Google. En países donde no se puede acceder a Google, el botón Compartir y el comando `Compartir` no se muestran.

## Comandos relacionados

- [Export Manager](../export-manager/) — guardar un DXF o JSON en tu equipo o en Google Drive
- [Import](../import/) — abrir un dibujo desde tu equipo o desde Google Drive
- [File Manager](../file-manager/) — dibujos guardados en tu navegador, incluidas las copias compartidas que abriste
