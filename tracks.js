// Albums for studio.html. Pick one from the "Album" menu on the page.
// Local files (optional): tracks/<album>/<NN Title>.mp3. Each song plays its MP3 when the file is there, else streams from Suno.
// Order = the album order (track 1 first). Side A = take 1 (the older take of each pair), Side B = take 2.
window.ALBUMS = {
  "Jeuno Night Arcade (Side A)": [
    "01 Lights over Ru'Lude.mp3",
    "02 Arcade Window Shopping.mp3",
    "03 Airship at Midnight.mp3",
    "04 Duty-Free Daydream.mp3",
    "05 Moonshade Butterfly.mp3",
    "06 Rolanberry Tea for One.mp3",
    "07 Harbor Bridge Neon.mp3",
    "08 Auction House After Hours.mp3",
    "09 Troupe Mayakov Rehearsal.mp3",
    "10 Last Flight to Kazham.mp3"
  ],
  "Jeuno Night Arcade (Side B)": [
    "01 Lights over Ru'Lude.mp3",
    "02 Arcade Window Shopping.mp3",
    "03 Airship at Midnight.mp3",
    "04 Duty-Free Daydream.mp3",
    "05 Moonshade Butterfly.mp3",
    "06 Rolanberry Tea for One.mp3",
    "07 Harbor Bridge Neon.mp3",
    "08 Auction House After Hours.mp3",
    "09 Troupe Mayakov Rehearsal.mp3",
    "10 Last Flight to Kazham.mp3"
  ],
  "Jeuno Moonshade Tango (Side A)": [
    "01 Tango of the Moonshade.mp3",
    "02 Bolero by Lamplight.mp3",
    "03 Rumba on the Grand Bridge.mp3",
    "04 Cha-Cha in the Arcade.mp3",
    "05 Habanera of the Troupe.mp3",
    "06 Midnight Milonga.mp3",
    "07 Paso Doble at the Palace.mp3",
    "08 Bossa for the Night Ferry.mp3",
    "09 Starlight Samba.mp3",
    "10 Last Waltz at Ru'Lude.mp3"
  ],
  "Jeuno Moonshade Tango (Side B)": [
    "01 Tango of the Moonshade.mp3",
    "02 Bolero by Lamplight.mp3",
    "03 Rumba on the Grand Bridge.mp3",
    "04 Cha-Cha in the Arcade.mp3",
    "05 Habanera of the Troupe.mp3",
    "06 Midnight Milonga.mp3",
    "07 Paso Doble at the Palace.mp3",
    "08 Bossa for the Night Ferry.mp3",
    "09 Starlight Samba.mp3",
    "10 Last Waltz at Ru'Lude.mp3"
  ]
};
// Suno song ids (private songs; the embed player streams them for visitors). sec = song length.
window.SUNO = {
  "Jeuno Night Arcade (Side A)": [
    {
      "title": "Lights over Ru'Lude",
      "id": "38e7e0dc-027a-46ee-a4ec-3bf0bbe5765a",
      "sec": 193
    },
    {
      "title": "Arcade Window Shopping",
      "id": "93d5cdaf-4a7f-4210-baac-334548582c31",
      "sec": 185
    },
    {
      "title": "Airship at Midnight",
      "id": "212f4e76-5959-45dc-b55b-ec706434d1e8",
      "sec": 187
    },
    {
      "title": "Duty-Free Daydream",
      "id": "ef8e5bb1-ffdb-4b7a-9edf-6f950ec38f7d",
      "sec": 188
    },
    {
      "title": "Moonshade Butterfly",
      "id": "9295825a-8df8-4ac2-9980-ada0c23f088f",
      "sec": 189
    },
    {
      "title": "Rolanberry Tea for One",
      "id": "8fbed9f6-e761-40e0-a6e9-b803dd71dab2",
      "sec": 183
    },
    {
      "title": "Harbor Bridge Neon",
      "id": "bc8ca4ab-7d6a-4beb-8e84-87a64b7dab11",
      "sec": 198
    },
    {
      "title": "Auction House After Hours",
      "id": "e3cdaf33-9e82-467d-89c2-d3e06f2852d9",
      "sec": 212
    },
    {
      "title": "Troupe Mayakov Rehearsal",
      "id": "deb84139-6450-4509-b695-8733b4d9c858",
      "sec": 166
    },
    {
      "title": "Last Flight to Kazham",
      "id": "364e4035-dfdc-4090-96d3-270b6ed12f66",
      "sec": 218
    }
  ],
  "Jeuno Night Arcade (Side B)": [
    {
      "title": "Lights over Ru'Lude",
      "id": "db832f73-5d90-4d41-ab16-dd4b976f834c",
      "sec": 193
    },
    {
      "title": "Arcade Window Shopping",
      "id": "2ddb7f6b-bc6e-4072-8238-eeaa49ec84ce",
      "sec": 182
    },
    {
      "title": "Airship at Midnight",
      "id": "579d5c43-2af9-4bcb-ac4e-5c79d7ee7fce",
      "sec": 192
    },
    {
      "title": "Duty-Free Daydream",
      "id": "21f57f9c-60fa-41db-8dda-077127a01d1f",
      "sec": 213
    },
    {
      "title": "Moonshade Butterfly",
      "id": "5f285246-b8fc-488a-a48f-acf04f080706",
      "sec": 198
    },
    {
      "title": "Rolanberry Tea for One",
      "id": "b98ec37f-44bb-41e6-ae7a-4b51a37d9b7c",
      "sec": 193
    },
    {
      "title": "Harbor Bridge Neon",
      "id": "5e11948d-9c56-4d48-a66e-243155305671",
      "sec": 193
    },
    {
      "title": "Auction House After Hours",
      "id": "e24b7b2d-6935-4b37-a95a-0545f6d246d1",
      "sec": 208
    },
    {
      "title": "Troupe Mayakov Rehearsal",
      "id": "94f0568d-1c78-45e8-a9a9-8b9e990d7673",
      "sec": 100
    },
    {
      "title": "Last Flight to Kazham",
      "id": "4cd4d8cb-ed48-46b6-9f85-509bf9bb27ff",
      "sec": 211
    }
  ],
  "Jeuno Moonshade Tango (Side A)": [
    {
      "title": "Tango of the Moonshade",
      "id": "b297d5ec-c6f1-4782-b730-3945bb4965ca",
      "sec": 152
    },
    {
      "title": "Bolero by Lamplight",
      "id": "797a9ba2-c56c-44b0-aac0-97cec0cbf076",
      "sec": 199
    },
    {
      "title": "Rumba on the Grand Bridge",
      "id": "dcc8a0c0-d87d-4eec-982b-d3fa3971d832",
      "sec": 190
    },
    {
      "title": "Cha-Cha in the Arcade",
      "id": "957fcf42-651f-4d4b-828a-659e93abd98e",
      "sec": 187
    },
    {
      "title": "Habanera of the Troupe",
      "id": "50cb8a5a-405b-4af3-8652-7a9d60abaf5b",
      "sec": 175
    },
    {
      "title": "Midnight Milonga",
      "id": "b8aba48a-207f-4160-a3a5-dfce966f7d37",
      "sec": 176
    },
    {
      "title": "Paso Doble at the Palace",
      "id": "1030ba24-b127-42c7-925d-f3bef912f405",
      "sec": 153
    },
    {
      "title": "Bossa for the Night Ferry",
      "id": "cfc0de88-29f6-4910-a504-4beeccf7a3c8",
      "sec": 199
    },
    {
      "title": "Starlight Samba",
      "id": "fefe8a72-2524-4086-85e6-5d1bce988fe9",
      "sec": 59
    },
    {
      "title": "Last Waltz at Ru'Lude",
      "id": "ebc33ca2-174f-4292-b79e-996bbc521bd3",
      "sec": 187
    }
  ],
  "Jeuno Moonshade Tango (Side B)": [
    {
      "title": "Tango of the Moonshade",
      "id": "faf00b37-3c66-4828-bb92-b2ae4ff2b0a7",
      "sec": 152
    },
    {
      "title": "Bolero by Lamplight",
      "id": "03f0c748-fd16-44c3-b583-31b8b1792713",
      "sec": 187
    },
    {
      "title": "Rumba on the Grand Bridge",
      "id": "78dc68b9-f1e5-4adf-bd84-361b6c51d022",
      "sec": 172
    },
    {
      "title": "Cha-Cha in the Arcade",
      "id": "0b6e1b15-7f7b-47ed-b9bd-c0868ebfdd11",
      "sec": 168
    },
    {
      "title": "Habanera of the Troupe",
      "id": "06628f01-d89b-4472-8a0a-bf75db11c9a6",
      "sec": 171
    },
    {
      "title": "Midnight Milonga",
      "id": "6f04a223-0486-41aa-bd47-0a4bc4f0b206",
      "sec": 182
    },
    {
      "title": "Paso Doble at the Palace",
      "id": "05e8cac8-74a2-4179-bf9d-5fb8f81dcaa6",
      "sec": 112
    },
    {
      "title": "Bossa for the Night Ferry",
      "id": "e36ed1bb-1460-4fb0-b2f9-85095bf4abcf",
      "sec": 204
    },
    {
      "title": "Starlight Samba",
      "id": "8ee5b2bb-e2f1-4aff-80b1-07861e8961d1",
      "sec": 156
    },
    {
      "title": "Last Waltz at Ru'Lude",
      "id": "d632a7b9-fd68-4229-9c71-479f69625dd7",
      "sec": 189
    }
  ]
};
// Private Suno playlists, one per album (Suno lists them newest-first).
window.SUNO_PLAYLISTS = {
  "Jeuno Night Arcade (Side A)": "c46d5e58-19ed-4a8a-bd7f-b6a630cb2a6a",
  "Jeuno Night Arcade (Side B)": "4e0d11db-5cc5-4553-bd7f-f13d88667a67",
  "Jeuno Moonshade Tango (Side A)": "49d2a561-c0f5-46c7-8a5d-1502799d513c",
  "Jeuno Moonshade Tango (Side B)": "1b93013a-c08a-42d6-89be-a40a5991f5c6",
};
