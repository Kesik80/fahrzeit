// реестр имен
const defaultCoords = {
  "Aleks": {lat: 51.511287, lng: 6.878713},
  "Anatolii": {lat: 51.522697, lng: 6.859275},
  "Andrii": {lat: 51.534558, lng: 6.861061},
  "Dima": {lat: 51.551753, lng: 7.102285},
  "Maikel": {lat: 51.556472, lng: 6.731424},
  "Marvin": {lat: 51.556472, lng: 6.731424},
  "Phil": {lat: 51.518885, lng: 6.876953},
  "René": {lat: 51.476281, lng: 6.861856},
  "Sergii": {lat: 51.530133, lng: 6.850858},
  "Sergio": {lat: 51.519965, lng: 6.887640},
  "Vasyl": {lat: 51.515352, lng: 6.893390},
  "Friedhelm": {lat: 51.513336, lng: 6.754362}
};

// реестр станций
this.stations = {
  "Aachen": {lat: 50.773630, lng: 6.123612},
  "Altenhundem": {lat: 51.099143, lng: 8.068086},
  "Bestwig": {lat: 51.363982, lng: 8.404840},
  "Dortmund Obereving": {lat: 51.540635, lng: 7.478439},
  "Dortmund Scharnhorst": {lat: 51.540518, lng: 7.539555},
  "Dortmund-Lütgendortmund": {lat: 51.497711, lng: 7.366530},
  "Duisburg Hochfeld": {lat: 51.409617, lng: 6.764010},
  "Düsseldorf Raht": {lat: 51.270511, lng: 6.825857},
  "Düsseldorf-Gerresheim": {lat: 51.220547, lng: 6.865885},
  "Engelskirchen": {lat: 50.985726, lng: 7.408556},
  "Essen": {lat: 51.449515, lng: 7.001882},
  "Essen Donao": {lat: 51.452360, lng: 7.021928},
  "Essen West": {lat: 51.453927, lng: 6.979462},
  "Finnentrop": {lat: 51.173195, lng: 7.963988},
  "Fröndenberg": {lat: 51.470899, lng: 7.764095},
  "Gelsenkirchen Horst Nord": {lat: 51.541535, lng: 7.020281},
  "Gelsenkirchen Horst Nord 2": {lat: 51.539072, lng: 7.009012},
  "Gelsenkirchen-Bismarck": {lat: 51.538627, lng: 7.108037},
  "Gevelsberg-West": {lat: 51.316939, lng: 7.314008},
  "Gutersloh": {lat: 51.907774, lng: 8.388256},
  "Hagen": {lat: 51.372305, lng: 7.462295},
  "Hagen Hbf": {lat: 51.362268, lng: 7.461884},
  "Hamm": {lat: 51.672751, lng: 7.811458},
  "Heiger": {lat: 50.741346, lng: 8.220956},
  "Holzwickede": {lat: 51.505033, lng: 7.619762},
  "Köln Bonntor": {lat: 50.917379, lng: 6.948700},
  "Köln Kalk Nord": {lat: 50.940035, lng: 7.015802},
  "Köln Kalk Süden": {lat: 50.947590, lng: 7.012243},
  "Köln Longerich": {lat: 50.997722, lng: 6.900617},
  "Köln-Deutzerfeld": {lat: 50.939972, lng: 6.987889},
  "Köln-Deutzerfeld 2": {lat: 50.944444, lng: 6.992073},
  "Köln-Kalk, Stumpfgleis": {lat: 50.931185, lng: 7.013403},
  "Lage": {lat: 51.991198, lng: 8.800968},
  "Limburg Lahn": {lat: 50.381182, lng: 8.056253},
  "Menden": {lat: 51.439580, lng: 7.784604},
  "Münster (Westf)": {lat: 51.955868, lng: 7.636740},
  "Recklinghausen": {lat: 51.621831, lng: 7.206602},
  "Recklinghausen Süd": {lat: 51.568298, lng: 7.198117},
  "Scharnhorst": {lat: 51.540575, lng: 7.539510},
  "Schwerte": {lat: 51.440231, lng: 7.558396},
  "Siedlinghause": {lat: 51.258472, lng: 8.473667},
  "Siegen": {lat: 50.877763, lng: 8.020839},
  "Troisdorf": {lat: 50.820005, lng: 7.129251},
  "Troisdorf SW": {lat: 50.814186, lng: 7.146110},
  "Wanne-Eickel": {lat: 51.536053, lng: 7.184348},
  "Wanne-Eickel 2": {lat: 51.534819, lng: 7.181459},
  "Wesel": {lat: 51.660269, lng: 6.629993},
  "Witten": {lat: 51.437504, lng: 7.326606},
  "Wuppertal-Langerfeld": {lat: 51.278872, lng: 7.244835},
  "Wuppertal-Steinbeck": {lat: 51.245710, lng: 7.130845},
  "Wuppertal-Vohwinkel": {lat: 51.233474, lng: 7.072435}
};

// Время в пути между участниками
this.travelTimes = {
  "Sergii-Anatolii": 5,
  "Sergii-Andrii": 5,
  "Sergii-Sergio": 10,
  "Sergii-Dima": 30,
  "Andrii-Anatolii": 5,
  "Andrii-Sergio": 10,
  "Andrii-Dima": 25,
  "Anatolii-Sergio": 10,
  "Anatolii-Dima": 25,
  "Sergio-Dima": 30,
  "Marvin-Sergii": 20,
  "Marvin-Anatolii": 20,
  "Marvin-Andrii": 20,
  "Marvin-Sergio": 25,
  "Marvin-Dima": 30,
  "Maikel-Sergii": 20,
  "Maikel-Andrii": 20,
  "Maikel-Anatolii": 20,
  "Maikel-Sergio": 20,
  "Maikel-Dima": 30,
  "Maikel-Marvin": 5,
  "René-Sergii": 15,
  "René-Andrii": 15,
  "René-Anatolii": 15,
  "René-Sergio": 15,
  "René-Dima": 30,
  "René-Marvin": 20,
  "René-Maikel": 20,
  "Vasyl-Sergii": 15,
  "Vasyl-Andrii": 10,
  "Vasyl-Anatolii": 10,
  "Vasyl-Sergio": 5,
  "Vasyl-Dima": 30,
  "Vasyl-Marvin": 20,
  "Vasyl-Maikel": 20,
  "Vasyl-René": 15,
  "Maikel-René": 25,
  "Maikel-Vasyl": 20,
  "Aleks-Sergii": 15,
  "Aleks-Anatolii": 10,
  "Aleks-Andrii": 10,
  "Aleks-Sergio": 5,
  "Aleks-Dima": 30,
  "Aleks-René": 15,
  "Aleks-Marvin": 25,
  "Aleks-Vasyl": 5,
  "Aleks-Maikel": 25,
  "Phil-Sergii": 10,
  "Phil-Anatolii": 5,
  "Phil-Aleks": 5,
  "Phil-Sergio": 5,
  "Phil-Vasyl": 5,
  "Phil-René": 15,
  "Phil-Dima": 20,
  "Phil-Andrii": 5,
  "Phil-Marvin": 20,
  "Phil-Maikel": 20,
  "Friedhelm-Aleks": 20,
  "Friedhelm-Anatolii": 25,
  "Friedhelm-Andrii": 20,
  "Friedhelm-Dima": 35,
  "Friedhelm-Maikel": 10,
  "Friedhelm-Marvin": 10,
  "Friedhelm-Phil": 25,
  "Friedhelm-René": 20,
  "Friedhelm-Sergii": 25,
  "Friedhelm-Sergio": 25,
  "Friedhelm-Vasyl": 25
};

// Пункты встречи (Treffpunkt)
this.treffpunkt = {
  "Golf Parkplatz": {lat: 51.522662, lng: 6.892937},
  "Lirich P&R Parkplatz": {lat: 51.475975, lng: 6.812210},
  "OLGA-Park": {lat: 51.500434, lng: 6.868634},
  "P&R A42": {lat: 51.535652, lng: 7.096069},
  "P&R Herten A2": {lat: 51.572438, lng: 7.133029},
  "Rathaus Osterfeld": {lat: 51.501029, lng: 6.889456},
  "parking Gelsenkirchen": {lat: 51.565900, lng: 7.068720}
};

// Время в пути от пункта встречи до каждого участника
this.trefftravelTimes = {
  "OLGA-Park-Sergii": 10,
  "OLGA-Park-Andrii": 10,
  "OLGA-Park-Anatolii": 10,
  "OLGA-Park-Sergio": 10,
  "OLGA-Park-Dima": 25,
  "OLGA-Park-Marvin": 15,
  "OLGA-Park-Maikel": 15,
  "OLGA-Park-René": 10,
  "OLGA-Park-Vasyl": 10,
  "Lirich P&R Parkplatz-Sergii": 15,
  "Lirich P&R Parkplatz-Anatolii": 10,
  "Lirich P&R Parkplatz-René": 10,
  "Lirich P&R Parkplatz-Andrii": 10,
  "Lirich P&R Parkplatz-Sergio": 15,
  "Lirich P&R Parkplatz-Dima": 25,
  "Lirich P&R Parkplatz-Marvin": 15,
  "Lirich P&R Parkplatz-Vasyl": 15,
  "Lirich P&R Parkplatz-Maikel": 15,
  "Lirich P&R Parkplatz-Aleks": 10,
  "Rathaus Osterfeld-Sergii": 10,
  "Rathaus Osterfeld-Anatolii": 10,
  "Rathaus Osterfeld-Andrii": 10,
  "Rathaus Osterfeld-Sergio": 10,
  "Rathaus Osterfeld-Dima": 20,
  "Rathaus Osterfeld-René": 10,
  "Rathaus Osterfeld-Marvin": 15,
  "Rathaus Osterfeld-Vasyl": 5,
  "Rathaus Osterfeld-Maikel": 15,
  "Rathaus Osterfeld-Aleks": 5,
  "P&R Herten A2-Sergii": 20,
  "P&R Herten A2-Anatolii": 20,
  "P&R Herten A2-Andrii": 15,
  "P&R Herten A2-Sergio": 20,
  "P&R Herten A2-Dima": 10,
  "P&R Herten A2-René": 25,
  "P&R Herten A2-Marvin": 25,
  "P&R Herten A2-Vasyl": 20,
  "P&R Herten A2-Maikel": 25,
  "P&R Herten A2-Aleks": 25,
  "Golf Parkplatz-Sergii": 10,
  "Golf Parkplatz-Anatolii": 10,
  "Golf Parkplatz-Andrii": 10,
  "Golf Parkplatz-Sergio": 2,
  "Golf Parkplatz-Dima": 20,
  "Golf Parkplatz-René": 15,
  "Golf Parkplatz-Marvin": 20,
  "Golf Parkplatz-Vasyl": 5,
  "Golf Parkplatz-Maikel": 20,
  "Golf Parkplatz-Aleks": 5,
  "P&R A42-Sergii": 20,
  "P&R A42-Andrii": 20,
  "P&R A42-Anatolii": 15,
  "P&R A42-Sergio": 15,
  "P&R A42-Dima": 10,
  "P&R A42-Marvin": 25,
  "P&R A42-Maikel": 25,
  "P&R A42-René": 15,
  "P&R A42-Vasyl": 15,
  "OLGA-Park-Aleks": 5,
  "P&R A42-Aleks": 15,
  "Golf Parkplatz-Phil": 5,
  "Lirich P&R Parkplatz-Phil": 15,
  "OLGA-Park-Phil": 5,
  "P&R A42-Phil": 20,
  "P&R Herten A2-Phil": 20,
  "Rathaus Osterfeld-Phil": 10,
  "parking Gelsenkirchen-Aleks": 20,
  "parking Gelsenkirchen-Anatolii": 17,
  "parking Gelsenkirchen-Andrii": 14,
  "parking Gelsenkirchen-Dima": 9,
  "parking Gelsenkirchen-Maikel": 27,
  "parking Gelsenkirchen-Marvin": 27,
  "parking Gelsenkirchen-Phil": 19,
  "parking Gelsenkirchen-René": 27,
  "parking Gelsenkirchen-Sergii": 17,
  "parking Gelsenkirchen-Sergio": 20,
  "parking Gelsenkirchen-Vasyl": 20,
  "parking Gelsenkirchen-Friedhelm": 26
};

// Приоритетные списки остановок и попутчики
this.participantOrders = {
  "Sergii": ["Anatolii","Phil","Aleks","Sergio","Vasyl",{"treffpunkt":"Rathaus Osterfeld","persons":["René"]}],
  "Anatolii": ["Sergii","Sergio","Aleks","Vasyl"],
  "Andrii": ["Sergii","Anatolii","Sergio","Dima"],
  "Sergio": ["Anatolii","Sergii","Andrii","Dima"],
  "Dima": ["Anatolii","Sergii","Andrii","Sergio"],
  "Aleks": ["Sergio",{"main":"Anatolii","subParticipants":["René"]},"Sergii"]
};

// Прощание
const defaultFarewellData = {
  "text": "Bis später! 👋",
  "list": [
    "Bis später! 👋",
    "Bis morgen früh! 👋",
    "Tschüss! 👋",
    "Bis bald! 👋",
    "Bis gleich! 👋"
  ]
};

// Список приветствий
const defaultGreetingsData = [
  "Moin zusammen",
  "Hallo zusammen",
  "Guten Morgen",
  "Guten Tag"
];

// Конечные точки
const defaultMachineDestinationsData = [
  { name: "an der Maschine", lat: null, lng: null },
  { name: "im Büro Bochum", lat: 51.503883, lng: 7.240038 },
  { name: "an der Sauna", lat: 51.509300, lng: 6.903112 },
  { name: "Hotel \"Am Stadtpark\"", lat: 51.178319, lng: 9.368378 },
  { name: "Opladen Plasser", lat: 51.059318, lng: 7.012283 },
  { name: "Deutsch Kurs", lat: 51.481780, lng: 7.137622 },
  { name: "InnoTrans Messe Berlin", lat: 52.501243, lng: 13.274211 },
  { name: "Flair Hotel Grüner Baum", lat: 47.940288, lng: 8.500718 },
  { name: "Hotel Restaurant Lindenhof", lat: 47.930007, lng: 8.446988 },
  { name: "Party", lat: 51.393357, lng: 7.078747 }
];

// Служебный блок редактора: когда запись добавлена (c) и изменена (u).
// Главная страница его не читает — нужен только для сортировки «по дате».
const defaultEntryMetaData = {
  "defaultCoords": {
    "Maikel": {
      "c": "2026-09-05T02:52:32.861Z",
      "u": "2026-09-05T02:52:32.861Z"
    },
    "Phil": {
      "c": "2026-09-27T15:05:42.257Z",
      "u": "2026-12-12T19:46:05.465Z"
    },
    "Vasyl": {
      "c": "2026-09-12T17:44:21.275Z",
      "u": "2026-09-21T00:16:35.852Z"
    },
    "Friedhelm": {
      "c": "2026-10-28T18:36:34.948Z",
      "u": "2026-10-28T18:36:52.352Z"
    }
  },
  "stations": {
    "Aachen": {
      "c": "2026-10-19T12:55:44.371Z",
      "u": "2026-10-19T12:55:44.371Z"
    },
    "Altenhundem": {
      "c": "2026-12-08T10:09:29.297Z",
      "u": "2026-12-08T10:09:29.297Z"
    },
    "Bestwig": {
      "c": "2026-10-25T19:28:40.237Z",
      "u": "2026-10-25T19:29:00.182Z"
    },
    "Dortmund Scharnhorst": {
      "c": "2026-10-21T12:16:39.122Z",
      "u": "2026-10-21T12:16:59.342Z"
    },
    "Duisburg Hochfeld": {
      "c": "2026-09-03T22:51:42.865Z",
      "u": "2026-09-03T22:51:42.865Z"
    },
    "Düsseldorf-Gerresheim": {
      "c": "2026-09-27T14:56:26.725Z",
      "u": "2026-09-27T14:56:26.725Z"
    },
    "Essen": {
      "c": "2026-09-20T13:32:49.076Z",
      "u": "2026-09-20T13:32:49.076Z"
    },
    "Essen Donao": {
      "c": "2026-09-28T12:15:38.980Z",
      "u": "2026-10-15T20:26:21.766Z"
    },
    "Finnentrop": {
      "c": "2026-11-25T12:00:07.025Z",
      "u": "2026-11-25T12:00:07.025Z"
    },
    "Fröndenberg": {
      "c": "2026-10-07T09:13:19.498Z",
      "u": "2026-10-07T09:14:18.963Z"
    },
    "Hagen": {
      "c": "2026-09-08T00:37:49.325Z",
      "u": "2026-09-08T00:37:49.325Z"
    },
    "Heiger": {
      "c": "2026-10-31T14:05:45.314Z",
      "u": "2026-10-31T14:05:45.314Z"
    },
    "Köln Bonntor": {
      "c": "2026-09-15T02:50:59.677Z",
      "u": "2026-12-06T16:04:16.085Z"
    },
    "Köln Longerich": {
      "c": "2026-12-02T10:09:07.279Z",
      "u": "2026-12-02T10:09:39.038Z"
    },
    "Köln-Deutzerfeld 2": {
      "c": "2026-10-24T09:04:46.158Z",
      "u": "2026-10-24T09:04:46.158Z"
    },
    "Limburg Lahn": {
      "c": "2026-12-04T15:40:11.345Z",
      "u": "2026-12-05T04:49:07.795Z"
    },
    "Menden": {
      "c": "2026-12-11T14:36:55.064Z",
      "u": "2026-12-11T14:37:29.041Z"
    },
    "Recklinghausen": {
      "c": "2026-09-25T10:22:20.394Z",
      "u": "2026-09-25T10:22:20.394Z"
    },
    "Scharnhorst": {
      "c": "2026-11-03T15:07:00.213Z",
      "u": "2026-11-03T15:07:00.213Z"
    },
    "Siedlinghause": {
      "c": "2026-10-28T20:13:05.151Z",
      "u": "2026-10-28T20:13:05.151Z"
    },
    "Siegen": {
      "c": "2026-10-31T12:13:04.312Z",
      "u": "2026-10-31T12:13:16.056Z"
    },
    "Troisdorf": {
      "c": "2026-10-12T20:26:16.442Z",
      "u": "2026-10-12T20:49:53.378Z"
    },
    "Troisdorf SW": {
      "c": "2026-10-03T13:03:57.597Z",
      "u": "2026-10-12T20:23:29.473Z"
    },
    "Wanne-Eickel 2": {
      "c": "2026-09-19T10:08:36.730Z",
      "u": "2026-09-19T10:08:36.730Z"
    },
    "Wesel": {
      "c": "2026-10-14T16:40:50.226Z",
      "u": "2026-10-14T16:41:00.423Z"
    },
    "Witten": {
      "c": "2026-10-10T14:16:58.042Z",
      "u": "2026-10-10T14:16:58.042Z"
    }
  },
  "treffpunkt": {
    "Golf Parkplatz": {
      "c": "2026-09-12T17:45:05.265Z",
      "u": "2026-09-12T17:45:05.265Z"
    },
    "P&R A42": {
      "c": "2026-09-12T17:46:01.391Z",
      "u": "2026-09-12T17:46:01.391Z"
    },
    "Rathaus Osterfeld": {
      "c": "2026-09-03T22:04:43.685Z",
      "u": "2026-09-12T17:46:39.078Z"
    },
    "parking Gelsenkirchen": {
      "c": "2026-12-04T15:47:12.471Z",
      "u": "2026-12-04T15:47:12.471Z"
    }
  },
  "times": {
    "tt:Maikel-Anatolii": 1,
    "tt:Phil-Anatolii": 1,
    "tt:Friedhelm-Dima": 1,
    "treff:P&R A42-Phil": 1,
    "treff:parking Gelsenkirchen-Aleks": 1,
    "treff:parking Gelsenkirchen-Anatolii": 1,
    "treff:parking Gelsenkirchen-Andrii": 1,
    "treff:parking Gelsenkirchen-Dima": 1,
    "treff:parking Gelsenkirchen-Maikel": 1,
    "treff:parking Gelsenkirchen-Marvin": 1,
    "treff:parking Gelsenkirchen-Phil": 1,
    "treff:parking Gelsenkirchen-René": 1,
    "treff:parking Gelsenkirchen-Sergii": 1,
    "treff:parking Gelsenkirchen-Sergio": 1,
    "treff:parking Gelsenkirchen-Vasyl": 1,
    "treff:parking Gelsenkirchen-Friedhelm": 1
  }
};