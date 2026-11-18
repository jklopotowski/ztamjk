import React, { useRef, useState } from "react";
import { IonCard, IonCardContent, IonGrid, IonRow, IonAlert, IonLabel, IonInput, IonButton} from "@ionic/react";

const Czworokat: React.FC = () => {
  const aRef = useRef<HTMLIonInputElement>(null);
  const bRef = useRef<HTMLIonInputElement>(null);
  const cRef = useRef<HTMLIonInputElement>(null);
  const dRef = useRef<HTMLIonInputElement>(null);
  const alphaRef = useRef<HTMLIonInputElement>(null);
  const gammaRef = useRef<HTMLIonInputElement>(null);
  const [pokazAlert, setPokazAlert] = useState(false);
  const [pokazAlert1, setPokazAlert1] = useState(false);
  const [pokazAlert2, setPokazAlert2] = useState(false);
  const [wynik, setWynik] = useState<string | null>(null);
  const obliczPole = () => {
    const a = Number(aRef.current?.value);
    const b = Number(bRef.current?.value);
    const c = Number(cRef.current?.value);
    const d = Number(dRef.current?.value);
    const alpha = Number(alphaRef.current?.value);
    const gamma = Number(gammaRef.current?.value);
    if (a==null||b==null||c==null||d==null||a<=0||b<=0||c<= 0||d<= 0) {
      setPokazAlert(true);
      setWynik(null);
      return;
    }
    if (alpha==null||gamma==null||alpha<=0||gamma<=0||alpha>=360||gamma>=360) {
      setPokazAlert1(true);
      setWynik(null);
      return;
    }
    const s=(a+b+c+d)/2;
    const katyradian=((alpha + gamma)/2)*(Math.PI/180);
    const pierwiastek=(s-a)*(s-b)*(s-c)*(s-d)-a*b*c*d*Math.pow(Math.cos(katyradian),2);
    if (pierwiastek<=0) {
      setPokazAlert2(true);
      setWynik(null);
      return;
    }
    const p=Math.sqrt(pierwiastek);
    setWynik(p.toFixed(2));
  };

  return (
    <IonCard>
    <IonCardContent>
        <IonCardContent>
            {wynik && (
              <IonCardContent>
                <h1>Pole = {wynik}</h1>
              </IonCardContent>
            )}
        </IonCardContent>
        <IonGrid>
            <IonRow>
              <IonLabel>Bok a</IonLabel>
              <IonInput ref={aRef} type="number" />
            </IonRow>
            <IonRow>
              <IonLabel>Bok b</IonLabel>
              <IonInput ref={bRef} type="number" />
            </IonRow>
            <IonRow>          
              <IonLabel>Bok c</IonLabel>
              <IonInput ref={cRef} type="number" />
            </IonRow>
            <IonRow>          
              <IonLabel>Bok d</IonLabel>
              <IonInput ref={dRef} type="number" />
            </IonRow>
            <IonRow>
              <IonLabel>Kąt α</IonLabel>
              <IonInput ref={alphaRef} type="number" />
            </IonRow>
            <IonRow>
              <IonLabel>Kąt γ</IonLabel>
              <IonInput ref={gammaRef} type="number" />
            </IonRow>
            <IonRow>
              <IonButton expand="block" onClick={obliczPole} className="ion-margin-top">Oblicz pole</IonButton>
            </IonRow>
        </IonGrid>
      <IonAlert
          isOpen={pokazAlert}
          header="Błąd"
          message="Wszystkie boki muszą być podane i dodatnie"
          buttons={['OK']}
          onDidDismiss={() => setPokazAlert(false)}
      />
      <IonAlert
          isOpen={pokazAlert1}
          header="Błąd"
          message="Oba kąty muszą być podane i z przedziału (0°, 360°)"
          buttons={['OK']}
          onDidDismiss={() => setPokazAlert1(false)}
      />
      <IonAlert
          isOpen={pokazAlert2}
          header="Błąd"
          message="Taki czworokąt nie istnieje"
          buttons={['OK']}
          onDidDismiss={() => setPokazAlert2(false)}
      />
    </IonCardContent>
</IonCard>
  );
};

export default Czworokat;