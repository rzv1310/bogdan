# Header și buton WhatsApp pe desktop (RO + EN)

## Ce se schimbă
1. Pe homepage (RO și EN), pe desktop, meniul de sus va fi ascuns la încărcare și va coborî lin după primul scroll (peste 50px), exact ca pe mobil. După apariție rămâne fixat sus pe tot parcursul paginii. Pe celelalte pagini meniul rămâne vizibil de la început, ca acum.
2. Butonul rotund verde WhatsApp din dreapta jos va apărea și pe desktop, la aceeași poziție, culoare și link ca pe mobil.

## Detalii tehnice
- `src/components/layout/Header.tsx`: header devine `fixed` și pe desktop (se elimină `md:sticky` și `md:translate-y-0`), astfel încât logica `scrolled` existentă se aplică la toate lățimile. Pe paginile non-homepage se adaugă un spacer `h-16` doar pe desktop (pe mobil există deja comportamentul actual), ca să nu se suprapună conținutul.
- `src/components/layout/WhatsAppButton.tsx`: se elimină `md:hidden`; pe desktop poziție `md:bottom-6 md:right-6`.
