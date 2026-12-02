const URL = 'https://api.open-meteo.com/v1/forecast';
export async function fetchWeather(LAT: string, LON: string) {
    const params = new URLSearchParams({
        latitude: LAT,
        longitude: LON,
        current: 'temperature_2m'
    });
    let response;
    try {
        response = await fetch(`${URL}?${params}`);
    } catch {
        throw new Error('Brak połączenia z internetem.');
    }
    if (!response.ok) {
        if (response.status === 404) throw new Error('Niepoprawna lokalizacja.');
        throw new Error(`Błąd serwera pogody (${response.status}).`);
    }
    return response.json();
}