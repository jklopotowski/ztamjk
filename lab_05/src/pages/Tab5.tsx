import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab5.css';
import Czworokat from '../components/Czworokat';

const Tab4: React.FC = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Pole czworokąta</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Pole czworokąta</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <Czworokat />
            </IonContent>
        </IonPage>
    );
};

export default Tab4;