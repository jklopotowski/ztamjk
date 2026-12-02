# Lab 07 – [Galeria zdjęć — kamera, pamięć urządzenia, geolokalizacja i REST API]
## Co zostało zrealizowane
Została wykonana aplikacja Ionic z zakładkami wykorzystująca kamerę, system plików i geolokację dorobienia zdjęć i zapisywania ich w pamięci wraz ze współrzędnymi GPS i temperaturą.
## Uruchomienie
Po pobraniu katalogu z repozytorium GitHub należy umieścić go w odpowiednim folderze, który nie będzie blokował plików w node_modules, może być to na przykład C:\dev\lab_07. Brakuje odpowiednich modułów npm, które trzeba pobrać. Pierwszym krokiem jest uruchomienie wiersza poleceń w folderze lab_06, a w nim komendy:
```bash 
npm install
``` 
Po pobraniu odpowiednich modułów możemy uruchomić aplikację w trybie deweloperskim poleceniem:
```bash 
ionic serve
``` 
Aplikacja zostanie udostępniona pod wskazanym w wierszu poleceń adresie (http://localhost:8100).

Aby uruchomić zbudowaną aplikację Android należy użyc komendy 
```bash
ionic cap sync
```
a następnie uruchomić ten projekt w Android Studio 
```bash
ionic cap open android
```
Można użyć wtedy emulatora Android albo własnego telefonu podłączonego poprzez USB z włączonym debugowaniem.

## Obrazki
Widok galerii w przeglądarce w widoku telefonu ze zdjęciami podpisanymi współrzędnymi i temperaturą, z prawej strony zapytanie do pogody

![widok galerii](./1.png)

Odpowiedź OpenMeteo w zakładce Network

![odpowiedz pogody](./2.png)

Aplikacja uruchomiona na telefonie

![aplikacja na telefonie](./3.jpg)
