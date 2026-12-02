"use strict";
exports.__esModule = true;
var react_1 = require("@ionic/react");
var icons_1 = require("ionicons/icons");
var usePhotoGallery_1 = require("../hooks/usePhotoGallery");
require("./Tab2.css");
var Tab2 = function () {
    var _a = usePhotoGallery_1.usePhotoGallery(), photos = _a.photos, takePhoto = _a.takePhoto;
    return (React.createElement(react_1.IonPage, null,
        React.createElement(react_1.IonHeader, null,
            React.createElement(react_1.IonToolbar, null,
                React.createElement(react_1.IonTitle, null, "Galeria"))),
        React.createElement(react_1.IonContent, { fullscreen: true },
            React.createElement(react_1.IonHeader, { collapse: "condense" },
                React.createElement(react_1.IonToolbar, null,
                    React.createElement(react_1.IonTitle, { size: "large" }, "Galeria"))),
            React.createElement(react_1.IonGrid, null,
                React.createElement(react_1.IonRow, null, photos.map(function (photo) { return (React.createElement(react_1.IonCol, { size: "6", key: photo.filepath },
                    React.createElement("img", { src: photo.webviewPath, alt: "", loading: "lazy" }),
                    photo.lat !== undefined && photo.lon !== undefined && photo.temp !== undefined(React.createElement("p", { className: "opis" },
                        photo.lat.toFixed(4),
                        ", ",
                        photo.lon.toFixed(4),
                        ", ",
                        photo.temp,
                        " \u00B0C")))); }))),
            React.createElement(react_1.IonFab, { vertical: "bottom", horizontal: "center", slot: "fixed" },
                React.createElement(react_1.IonFabButton, { onClick: function () { return takePhoto(); } },
                    React.createElement(react_1.IonIcon, { icon: icons_1.camera }))))));
};
exports["default"] = Tab2;
