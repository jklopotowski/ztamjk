import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem, IonThumbnail, IonLabel } from '@ionic/react';
import './Tab1.css';

type Item = {
  src: string;
  text: string;
};
const items: Item[] = [
  { src: '1.jpg', text: 'Krowa na plaży' },
  { src: '2.jpg', text: 'Para nad szklanką' },
  { src: '3.jpg', text: 'Widelce na stole' },
  { src: '4.jpg', text: 'Światło na końcu tunelu' },
  { src: '5.jpg', text: 'Las' },
];

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Obrazki</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Obrazki</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList>
          {items.map((image) => (
            <IonItem key={image.src}>
              <IonThumbnail slot="start">
                <img src={"/photos/"+image.src} alt={image.text} loading="lazy" />
              </IonThumbnail>
              <IonLabel>{image.text}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
