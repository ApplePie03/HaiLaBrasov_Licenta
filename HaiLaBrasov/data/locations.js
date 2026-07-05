const locations = [{
        name: "Biserica Neagră",
        description: "Cea mai mare biserică gotică din România, un simbol al Brașovului.",
        category: ["Istoric", "Arhitectură", "Religios"],
        address: "Curtea Honterus 2, Brașov 500025",
        coordinates: {
            latitude: 45.641111,
            longitude: 25.588056,
        },
        images: ["URL_imagine_biserica_neagra_1", "URL_imagine_biserica_neagra_2"],
    },
    {
        name: "Muntele Tâmpa și Telecabina",
        description: "Muntele emblematic al orașului. Coordonatele indică Vârful Tâmpa (lângă literele BRASOV).",
        category: ["Natură", "Panoramă", "Activități în aer liber"],
        address: "Aleea Tiberiu Brediceanu, Brașov (Acces telecabină)",
        coordinates: {
            latitude: 45.638333,
            longitude: 25.595833,
        },
        images: ["URL_imagine_tampa_1", "URL_imagine_tampa_panoramă"],
    },
    {
        name: "Piața Sfatului",
        description: "Inima vechiului oraș, înconjurată de clădiri istorice și găzduind Casa Sfatului.",
        category: ["Istoric", "Piață", "Punct de întâlnire"],
        address: "Piața Sfatului, Brașov 500025",
        coordinates: {
            latitude: 45.641667,
            longitude: 25.589167,
        },
        images: ["URL_imagine_piata_sfatului_1", "URL_imagine_casa_sfatului"],
    },
    {
        name: "Strada Sforii",
        description: "Una dintre cele mai înguste străzi din Europa, folosită inițial ca un coridor de intervenție pentru pompieri.",
        category: ["Curiozități", "Istoric", "Arhitectură"],
        address: "Strada Sforii, Brașov 500025",
        coordinates: {
            latitude: 45.639316,
            longitude: 25.588836,
        },
        images: ["URL_imagine_strada_sforii_1", "URL_imagine_strada_sforii_2"],
    },
    {
        name: "Cetatea Brașovului (Cetățuia de pe Dealul Straja)",
        description: "Fortăreață medievală strategică ce oferă o vedere de 360 de grade asupra orașului.",
        category: ["Istoric", "Fortificații", "Panoramă"],
        address: "Dealul Cetății, Brașov",
        coordinates: {
            latitude: 45.649167,
            longitude: 25.591944,
        },
        images: ["URL_imagine_cetatuia_1", "URL_imagine_cetatuia_noaptea"],
    },
    {
        name: "Prima Școală Românească",
        description: "Muzeu istoric, locul unde s-au tipărit primele cărți în limba română (în curtea Bisericii Sf. Nicolae).",
        category: ["Istoric", "Muzeu", "Cultural"],
        address: "Piața Unirii 2-3, Brașov 500123",
        coordinates: {
            latitude: 45.6322,
            longitude: 25.5786,
        },
        images: [
            "URL_imagine_scoala_romaneasca_1",
            "URL_imagine_scoala_romaneasca_interior",
        ],
    },
    {
        name: "Poarta Ecaterinei",
        description: "Cea mai veche poartă a cetății Brașovului, cu cele patru turnulețe simbolice.",
        category: ["Istoric", "Fortificații", "Arhitectură"],
        address: "Strada Castelului/Șirul Beethoven, Brașov 500025",
        coordinates: {
            latitude: 45.63945,
            longitude: 25.58615,
        },
        images: [
            "URL_imagine_poarta_ecaterinei_1",
            "URL_imagine_poarta_ecaterinei_detaliu",
        ],
    },
];

module.exports = locations;