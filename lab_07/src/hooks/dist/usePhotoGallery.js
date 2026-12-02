"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
exports.__esModule = true;
exports.base64FromPath = exports.usePhotoGallery = void 0;
var react_1 = require("react");
var react_2 = require("@ionic/react");
var camera_1 = require("@capacitor/camera");
var core_1 = require("@capacitor/core");
var filesystem_1 = require("@capacitor/filesystem");
var preferences_1 = require("@capacitor/preferences");
var geolocation_1 = require("@capacitor/geolocation");
var fetchWeather_js_1 = require("../api/fetchWeather.js");
var PHOTO_STORAGE = 'photos';
function usePhotoGallery() {
    var _this = this;
    var _a = react_1.useState([]), photos = _a[0], setPhotos = _a[1];
    react_1.useEffect(function () {
        var loadSaved = function () { return __awaiter(_this, void 0, void 0, function () {
            var value, photosInStorage, _i, photosInStorage_1, photo, file;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, preferences_1.Preferences.get({ key: PHOTO_STORAGE })];
                    case 1:
                        value = (_a.sent()).value;
                        photosInStorage = value ? JSON.parse(value) : [];
                        if (!!react_2.isPlatform('hybrid')) return [3 /*break*/, 5];
                        _i = 0, photosInStorage_1 = photosInStorage;
                        _a.label = 2;
                    case 2:
                        if (!(_i < photosInStorage_1.length)) return [3 /*break*/, 5];
                        photo = photosInStorage_1[_i];
                        return [4 /*yield*/, filesystem_1.Filesystem.readFile({
                                path: photo.filepath, directory: filesystem_1.Directory.Data
                            })];
                    case 3:
                        file = _a.sent();
                        photo.webviewPath = "data:image/jpeg;base64," + file.data;
                        _a.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        setPhotos(photosInStorage);
                        return [2 /*return*/];
                }
            });
        }); };
        loadSaved();
    }, []);
    var savePicture = function (photo, fileName) { return __awaiter(_this, void 0, Promise, function () {
        var base64Data, file, savedFile;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!react_2.isPlatform('hybrid')) return [3 /*break*/, 2];
                    return [4 /*yield*/, filesystem_1.Filesystem.readFile({ path: photo.path })];
                case 1:
                    file = _a.sent();
                    base64Data = file.data;
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, base64FromPath(photo.webPath)];
                case 3:
                    base64Data = _a.sent();
                    _a.label = 4;
                case 4: return [4 /*yield*/, filesystem_1.Filesystem.writeFile({
                        path: fileName,
                        data: base64Data,
                        directory: filesystem_1.Directory.Data
                    })];
                case 5:
                    savedFile = _a.sent();
                    if (react_2.isPlatform('hybrid')) {
                        return [2 /*return*/, {
                                filepath: savedFile.uri, webviewPath: core_1.Capacitor.convertFileSrc(savedFile.uri)
                            }];
                    }
                    return [2 /*return*/, { filepath: fileName, webviewPath: photo.webPath }];
            }
        });
    }); };
    var search = function (lat, lon) { return __awaiter(_this, void 0, void 0, function () {
        var data, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetchWeather_js_1.fetchWeather(lat, lon)];
                case 1:
                    data = _a.sent();
                    return [2 /*return*/, data];
                case 2:
                    err_1 = _a.sent();
                    return [2 /*return*/, null];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    var getPlace = function () { return __awaiter(_this, void 0, Promise, function () {
        var position, tmp, st, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, geolocation_1.Geolocation.getCurrentPosition({
                            enableHighAccuracy: true, timeout: 20000
                        })];
                case 1:
                    position = _b.sent();
                    return [4 /*yield*/, search(position.coords.latitude.toString(), position.coords.longitude.toString())];
                case 2:
                    tmp = _b.sent();
                    st = tmp.current.temperature_2m;
                    return [2 /*return*/, { lat: position.coords.latitude, lon: position.coords.longitude, temp: st }];
                case 3:
                    _a = _b.sent();
                    return [2 /*return*/, {}];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    var takePhoto = function () { return __awaiter(_this, void 0, void 0, function () {
        var photo, fileName, savedPhoto, place, newPhotos;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, camera_1.Camera.getPhoto({
                        resultType: camera_1.CameraResultType.Uri,
                        source: camera_1.CameraSource.Camera,
                        quality: 100
                    })];
                case 1:
                    photo = _a.sent();
                    fileName = Date.now() + '.jpeg';
                    return [4 /*yield*/, savePicture(photo, fileName)];
                case 2:
                    savedPhoto = _a.sent();
                    return [4 /*yield*/, getPlace()];
                case 3:
                    place = _a.sent();
                    newPhotos = __spreadArrays([__assign(__assign({}, savedPhoto), place)], photos);
                    setPhotos(newPhotos);
                    preferences_1.Preferences.set({ key: PHOTO_STORAGE, value: JSON.stringify(newPhotos) });
                    return [2 /*return*/];
            }
        });
    }); };
    return { photos: photos, takePhoto: takePhoto };
}
exports.usePhotoGallery = usePhotoGallery;
function base64FromPath(path) {
    return __awaiter(this, void 0, Promise, function () {
        var response, blob;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(path)];
                case 1:
                    response = _a.sent();
                    return [4 /*yield*/, response.blob()];
                case 2:
                    blob = _a.sent();
                    return [2 /*return*/, new Promise(function (resolve, reject) {
                            var reader = new FileReader();
                            reader.onerror = reject;
                            reader.onload = function () {
                                if (typeof reader.result === 'string') {
                                    resolve(reader.result);
                                }
                                else {
                                    reject('method did not return a string');
                                }
                            };
                            reader.readAsDataURL(blob);
                        })];
            }
        });
    });
}
exports.base64FromPath = base64FromPath;
