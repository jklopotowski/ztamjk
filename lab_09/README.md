# Lab 09 – [Flutter - interfejs użytkownika: czat FriendlyChat]

## Co zostało zrealizowane

Została wykonana aplikacja Flutter będąca prostym czatem pomiędzy dwoma symulowanymi naprzemiennie użytkownikami i obrazkiem wyświetlanym gdy nie ma żadnych wiadomości na liście.

## Uruchomienie

Po pobraniu katalogu z repozytorium GitHub należy umieścić go w odpowiednim folderze, może być to na przykład C:\dev\lab_09. Brakuje odpowiednich zależności, które trzeba pobrać. Pierwszym krokiem jest uruchomienie wiersza poleceń w folderze lab_09, a w nim komendy:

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

Czat z kilkoma wiadomościami

![Czat z kilkoma wiadomościami](./1.png)

Czat z kilkoma wiadomościami z wariantem iOS (przycisk „Send”)

![Czat z kilkoma wiadomościami z wariantem iOS (przycisk „Send”)](./2.png)

Czat bez wiadomości z obrazkiem

![Czat bez wiadomości z obrazkiem](./3.png)
