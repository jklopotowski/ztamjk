import { IonCard, IonCardContent, IonGrid, IonAlert, IonCol, IonRow, IonButton } from '@ionic/react';
import { useRef, useState } from 'react';
const Kalkulator: React.FC = () => {
    const [tekst, setTekst] = useState<string>();
    const [liczba, setLiczba] = useState<number>();
    const [dzialanie, setDzialanie] = useState<string>();
    const [pokazAlert, setPokazAlert] = useState(false);
    const wcisnijLiczbe = (znak: string) => {
        if (tekst === undefined) {
            if (znak === ".") {
                setTekst("0.");
            } else {
                setTekst(znak);
            }
            return;
        }

        if (znak === "." && tekst.includes(".")) {
            return;
        }

        setTekst(tekst + znak);
    };

    const resetuj = () => {
        setTekst(undefined);
        setLiczba(undefined);
        setDzialanie(undefined);
    };

    const wcisnijDzialanie = (op: string) => {
        if(dzialanie!==undefined && tekst!==undefined && liczba!== undefined){
            oblicz();
            setTekst(undefined);
            setDzialanie(op);
            return;
        }
        if(dzialanie !== undefined){
            setDzialanie(op);
            return;
        }
        if (tekst !== undefined) {
            setLiczba(parseFloat(tekst));
            setDzialanie(op);
            setTekst(undefined);
            return;
        }
    };

    const oblicz = () => {
        if (liczba === undefined || dzialanie === undefined || tekst === undefined) {
            return;
        }
        const drugaLiczba = parseFloat(tekst);
        let wynik = 0;
        switch (dzialanie) {
            case "+":
                wynik = liczba + drugaLiczba;
                break;

            case "-":
                wynik = liczba - drugaLiczba;
                break;

            case "×":
                wynik = liczba * drugaLiczba;
                break;

            case "÷":
                if (drugaLiczba === 0) {
                    setPokazAlert(true);
                    return;
                }
                wynik = liczba / drugaLiczba;
                break;
        }

        wynik = parseFloat(wynik.toFixed(10));
        setTekst(wynik.toString());
        setLiczba(wynik);
        setDzialanie(undefined);
    };

    const usunOstatni = () => {
    if (tekst === undefined) return;
    if (tekst.length === 1) {
        setTekst(undefined);
    } else {
        setTekst(tekst.slice(0, -1));
    }
    };
return (
        <IonCard>
            <IonCardContent>
                <IonCardContent>
                    <IonCardContent className="wyswietlacz">
                        <h1>{liczba !== undefined && dzialanie !== undefined ? `${liczba} ${dzialanie} ${tekst ?? ""}` : tekst}</h1>
                    </IonCardContent>
                </IonCardContent>
                <IonGrid className="przyciski">
                    <IonRow>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("7")}>7</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("8")}>8</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("9")}>9</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijDzialanie("÷")}>÷</IonButton>
                        </IonCol>
                    </IonRow>
                    <IonRow>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("4")}>4</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("5")}>5</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("6")}>6</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijDzialanie("×")}>×</IonButton>
                        </IonCol>
                    </IonRow>
                    <IonRow>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("1")}>1</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("2")}>2</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("3")}>3</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijDzialanie("-")}>-</IonButton>
                        </IonCol>
                    </IonRow>
                    <IonRow>
                        <IonCol>
                            <IonButton onClick={resetuj}>C</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe("0")}>0</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijLiczbe(".")}>.</IonButton>
                        </IonCol>
                        <IonCol>
                            <IonButton onClick={() => wcisnijDzialanie("+")}>+</IonButton>
                        </IonCol>
                    </IonRow>
                    <IonRow>
                        <IonCol>
                            <IonButton onClick={usunOstatni}>⌫</IonButton>
                        </IonCol>
                        <IonCol/>
                        <IonCol>
                            <IonButton onClick={oblicz}>=</IonButton>
                        </IonCol>
                        <IonCol/>
                    </IonRow>
                </IonGrid>
                <IonAlert
                    isOpen={pokazAlert}
                    header="Błąd"
                    message="Nie można dzielić przez zero"
                    buttons={['OK']}
                    onDidDismiss={() => setPokazAlert(false)}
                />
            </IonCardContent>
        </IonCard>
    );
};
export default Kalkulator;
