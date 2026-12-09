# Lab 08 – [Pierwsza aplikacja: generator nazw]

## Co zostało zrealizowane

Została wykonana aplikacja Flutter, która losuje pary angielskich słów, wyświetla je na nieskończonej liście i pozwala zaznaczyć ulubione serduszkiem, wyświetlić je na ekranie "Saved Suggestions" oraz usunąć wszystkie ulubione z poziomu tego ekranu.

## Uruchomienie

Po pobraniu katalogu z repozytorium GitHub należy umieścić go w odpowiednim folderze, może być to na przykład C:\dev\lab_08. Brakuje odpowiednich zależności, które trzeba pobrać. Pierwszym krokiem jest uruchomienie wiersza poleceń w folderze lab_08, a w nim komendy:

```bash
flutter pub get
```

Dobrze wybrać sobie emulator Android z poziomu tego samego cmd poleceniem

```bash
flutter emulators
```

i uruchomić wskazany emulator android jeżeli jeszcze nie działa poprzez

```bash
flutter emulators --launch <emulator_id>
```

Po pobraniu odpowiednich zależności możemy zbudować i uruchomić aplikację poleceniem:

```bash
flutter run
```

## Obrazki

Lista par słów z kilkoma zapalonymi serduszkami

![Lista par słów z kilkoma zapalonymi serduszkami](./1.png)

Ekran "Saved Suggestions"

![ekran "Saved Suggestions"](./2.png)
