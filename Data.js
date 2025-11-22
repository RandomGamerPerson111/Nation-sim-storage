const Nations = {
    Daria: {
        CountryDesc: "A nation hellbent on research and research alone.",
        CountryType: ["Communist", "Technocracy", "Epistemiologist", "Research"],
        Gold: 0.08,
        GoldOre: 0.0,
        GoldOreGain: 0.0,
        GoldPerCapita: 0.001,
        TaxPercent: 9.0,
        CitizenHappiness: { value: 109.0, baseGain: 0.0, periodicGain: 2.0 },
        CitizenAnger: { value: 40.0, baseGain: 0.0, periodicGain: 5.0, divisor: 2.0 },
        Civilians: { count: 104.0, baseGain: 10.0, accel_t2: 1.0, percentBonus: 30.0, t2Cost: 100.0 },
        Ore: { iron: 100, copper: 10, tin: 5, coal: 0, salt: 0, sulfur: 0, titanium: 0, cobalt: 0, tungsten: 0, oil: 0, magnesium: 0, uranium: 0, hydrogen: 0, radium: 0, berylium: 0, plutonium: 0, mythril: 0, level: 0, variance: "-90.0%" },
        Has: {
            list: [],
            Alloys: { steel: { amount: 0, recipe: "10,1:0" }, bronze: { amount: 0, recipe: "1,1:1" }, gunpowder: { amount: 0, recipe: "1,1:1" } },
            Furnace: { level: 0, storage: { iron: 0, bronze: 0, coal: 0, salt: 0 }, capacity: { iron: 10000, bronze: 1000, coal: 500, salt: 500 } },
            Indus: { steamEngine: { count: 0, recipe: "10:10" }, gear: { count: 0, recipe: "1:10" }, factory: { count: 0, spec: "1000,1000:1" }, BORA: { count: 0, spec: "10K,10K,100K:1" } },
            ArmedForces: 0, Army: 0, Navy: 0, Airforce: 0, Research: { multiplier: 96 }
        }
    },

    DωnLatu: {
        CountryDesc: "idk what to put here",
        CountryType: ["Liberal", "Representative democracy", "none", "Science"],
        Gold: 10.32,
        GoldOre: 0.0,
        GoldOreGain: 0.0,
        GoldPerCapita: 0.001,
        TaxPercent: 9.0,
        CitizenHappiness: { value: 82.0, baseGain: 0.0, periodicGain: 1.0 },
        CitizenAnger: { value: 50.0, baseGain: 0.0, periodicGain: 0.0, divisor: 2.0 },
        Civilians: { count: 406.0, baseGain: 27.0, accel_t2: 1.0, percentBonus: 0.0, t2Cost: 75.0 },
        Ore: { iron: 20500, copper: 349000, tin: 250000, coal: 0, salt: 348000, sulfur: 0, titanium: 0, cobalt: 0, tungsten: 0, oil: 0, magnesium: 0, uranium: 0, hydrogen: 0, radium: 0, berylium: 0, plutonium: 0, mythril: 0, level: 15, variance: "+0.0%" },
        Has: {
            list: ["iron","copper","tin","salt"],
            Alloys: { steel: { amount: 0, recipe: "10,1:4" }, bronze: { amount: 0, recipe: "1,1:8" }, gunpowder: { amount: 0, recipe: "1,1:5" } },
            Furnace: { level: 4, storage: { iron: 500000, bronze: 75000, coal: 50000, salt: 50000, steel: 50000, cobalt: 0, tungsten: 0, oil: 0 }, capacity: { iron: 2500000, bronze: 750000, coal: 250000, salt: 250000, steel: 250000, cobalt: 100000, tungsten: 100000, oil: 25000 } },
            Indus: { steamEngine: { count: 0 }, gear: { count: 0 }, factory: { count: 0 }, BORA: { count: 0 } },
            ArmedForces: 0, Army: 0, Navy: 0, Airforce: 0, Research: { multiplier: 10 }
        }
    },

    Zibilia: {
        CountryDesc: "Like a star, this one is brightest near death",
        CountryType: ["Socialist", "Representative democracy", "none", "Population"],
        Gold: 8.4,
        GoldOre: 0.0,
        GoldOreGain: 1.0,
        GoldPerCapita: 0.05,
        TaxPercent: 1.0,
        CitizenHappiness: { value: 47.0, baseGain: 3.0, periodicGain: 2.0 },
        CitizenAnger: { value: 0.0, baseGain: 0.0, periodicGain: 0.0, divisor: 2.0 },
        Civilians: { count: 10699.0, baseGain: 764.0, accel_t2: 90.0, percentBonus: 5.0, t2Cost: 15.0 },
        Ore: { iron: 86000000, copper: 338000000, tin: 212000000, coal: 304000000, salt: 348000000, sulfur: 341000, titanium: 8170000, cobalt: 192000000, tungsten: 210000, oil: 32100000, magnesium: 0, uranium: 0, hydrogen: 0, radium: 0, berylium: 0, plutonium: 0, mythril: 0, level: 23, variance: "+0.0%" },
        Has: {
            list: ["iron","copper","tin","coal","salt","titanium","cobalt","tungsten","oil"],
            Alloys: { steel: { amount: 60000000, recipe: "10,1:7" }, bronze: { amount: 50000000, recipe: "1,1:34" }, gunpowder: { amount: 0, recipe: "1,1:8" } },
            Furnace: { level: 7, storage: { iron: 25000000, bronze: 15000000, coal: 2500000, salt: 2500000, steel: 2500000, cobalt: 2500000, tungsten: 2500000, oil: 2500000 }, capacity: { iron: 95000000, bronze: 35000000, coal: 7500000, salt: 7500000, steel: 7500000, cobalt: 7500000, tungsten: 7500000, oil: 7500000 } },
            Indus: { steamEngine: { count: 8000000 }, gear: { count: 710000 }, factory: { count: 0 }, BORA: { count: 238 } },
            ArmedForces: 0, Army: 2, Navy: 30, Airforce: 0, Research: { multiplier: 1 }, Boosts: ["Calculus","Relativity"]
        }
    },

    Borganor: {
        CountryDesc: "An industrial powerhouse, built to last.",
        CountryType: ["Liberal", "Direct democracy", "none", "Industrial^2"],
        Gold: 374.07,
        GoldOre: 56.0,
        GoldOreGain: 3.0,
        GoldPerCapita: 0.06,
        TaxPercent: 9.0,
        CitizenHappiness: { value: 65.0, baseGain: 0.0, periodicGain: 0.0 },
        CitizenAnger: { value: 25.0, baseGain: 0.0, periodicGain: 0.0, divisor: 2.0 },
        Civilians: { count: 2521.0, baseGain: 166.0, accel_t2: 15.0, percentBonus: 0.0, t2Cost: 100.0 },
        Ore: { iron: 158000000, copper: 162000000, tin: 149000000, coal: 158000000, salt: 163000000, sulfur: 1610000, titanium: 2290000, cobalt: 159000000, tungsten: 1610000, oil: 0, magnesium: 161000000, uranium: 0, hydrogen: 0, radium: 0, berylium: 0, plutonium: 0, mythril: 0, level: 22, variance: "+140.0%" },
        Has: {
            list: ["iron","copper","tin","coal","salt","sulfur","titanium","cobalt","tungsten","magnesium"],
            Alloys: { steel: { amount: 100000, recipe: "10,1:5" }, bronze: { amount: 12000000, recipe: "1,1:13" }, gunpowder: { amount: 0, recipe: "1,1:6" } },
            Furnace: { level: 5, storage: { iron: 2500000, bronze: 750000, coal: 250000, salt: 250000, steel: 250000, cobalt: 100000, tungsten: 100000, oil: 25000 }, capacity: { iron: 7500000, bronze: 1500000, coal: 750000, salt: 750000, steel: 750000, cobalt: 500000, tungsten: 500000, oil: 250000 } },
            Indus: { steamEngine: { count: 600000 }, gear: { count: 600000 }, factory: { count: 0 }, BORA: { count: 40 } },
            ArmedForces: 0, Army: 0, Navy: 0, Airforce: 0, Research: { multiplier: 1.8 }, Boosts: ["science"]
        }
    },

    Nich: {
        CountryDesc: "placeholder text",
        CountryType: ["Liberal", "Representative democracy", "none", "Basic"],
        Gold: 159.52,
        GoldOre: 0.0,
        GoldOreGain: 0.0,
        GoldPerCapita: 0.05,
        TaxPercent: 5.0,
        CitizenHappiness: { value: 117.0, baseGain: 0.0, periodicGain: 1.0 },
        CitizenAnger: { value: 0.0, baseGain: 0.0, periodicGain: 0.0, divisor: 2.0 },
        Civilians: { count: 2105.0, baseGain: 110.0, accel_t2: 5.0, percentBonus: 0.0, t2Cost: 50.0 },
        Ore: { iron: 94900, copper: 94900, tin: 100000000, coal: 20000000, salt: 94800, sulfur: 0, level: 4, variance: "+0.0%" },
        Has: {
            list: ["iron","copper","tin","coal","salt"],
            Alloys: { steel: { amount: 0, recipe: "10,1:4" }, bronze: { amount: 0, recipe: "1,1:8" }, gunpowder: { amount: 0, recipe: "1,1:5" } },
            Furnace: { level: 4, storage: { iron: 500000, bronze: 75000, coal: 50000, salt: 50000, steel: 50000, cobalt: 0, tungsten: 0, oil: 0 }, capacity: { iron: 2500000, bronze: 750000, coal: 250000, salt: 250000, steel: 250000, cobalt: 100000, tungsten: 100000, oil: 25000 } },
            Indus: { steamEngine: { count: 0 }, gear: { count: 0 }, factory: { count: 0 }, BORA: { count: 0 } },
            ArmedForces: 0, Army: 0, Navy: 0, Airforce: 0, Research: { multiplier: 1 }
        }
    },

    Cicia: {
        CountryDesc: "Industrial processes pulled along by the power of felines.",
        CountryType: ["Industrialist", "Representative democracy", "Macskracy", "industrial^2"],
        Gold: -34.1,
        GoldOre: 18.0,
        GoldOreGain: 4.0,
        GoldPerCapita: 0.25,
        TaxPercent: 9.0,
        CitizenHappiness: { value: 119.0, baseGain: 0.0, periodicGain: 0.0 },
        CitizenAnger: { value: 0.0, baseGain: 0.0, periodicGain: 0.0, divisor: 2.0 },
        Civilians: { count: 1414.0, baseGain: 203.0, accel_t2: 51.0, percentBonus: 0.0, t2Cost: 100.0 },
        Ore: { iron: 307000000, copper: 593000000, tin: 493000000, coal: 583000000, salt: 595000000, sulfur: 584000, titanium: 4560000, cobalt: 114000000, tungsten: 0, oil: 46900000, level: 25, variance: "+275.0%" },
        Has: {
            list: ["iron","copper","tin","coal","salt","titanium","oil","cobalt"],
            Alloys: { steel: { amount: 0, recipe: "10,1:6" }, bronze: { amount: 0, recipe: "1,1:21" }, gunpowder: { amount: 0, recipe: "1,1:7" } },
            Furnace: { level: 6, storage: { iron: 7500000, bronze: 1500000, coal: 750000, salt: 750000, steel: 750000, cobalt: 600000, tungsten: 600000, oil: 250000 }, capacity: { iron: 25000000, bronze: 15000000, coal: 2500000, salt: 2500000, steel: 2500000, cobalt: 2500000, tungsten: 2500000, oil: 2500000 } },
            Indus: { steamEngine: { count: 7100000 }, gear: { count: 2050000 }, factory: { count: 0 }, BORA: { count: 110 } },
            ArmedForces: 0, Army: 0, Navy: 20, Airforce: 32, Research: { multiplier: 0.9 }, Boosts: ["Cyber","Calculus"]
        }
    },

    Illuminance: {
        CountryDesc: "A quiet country that expands slowly but surely, spreading the word of the Lord.",
        CountryType: ["Industrialist", "Theocracy", "Macskracy", "Industry"],
        Gold: 61.1,
        GoldOre: 13.0,
        GoldOreGain: 6.0,
        GoldPerCapita: 0.01,
        TaxPercent: 9.0,
        CitizenHappiness: { value: 85.0, baseGain: 0.0, periodicGain: 0.0 },
        CitizenAnger: { value: 31.0, baseGain: 0.0, periodicGain: 3.0, divisor: 2.0 },
        Civilians: { count: 1570.0, baseGain: 109.0, accel_t2: 5.0, percentBonus: 20.0, t2Cost: 50.0 },
        Ore: { iron: 1550000, copper: 1640000, tin: 1440000, coal: 1640000, salt: 1710000, sulfur: 16300, titanium: 3570, cobalt: 1520000, tungsten: 16100, oil: 0, magnesium: 1620000, level: 16, variance: "+87.5%" },
        Has: {
            list: ["iron","copper","tin","coal","salt","sulfur","titanium","cobalt","tungsten","magnesium"],
            Alloys: { steel: { amount: 0, recipe: "10,1:4" }, bronze: { amount: 0, recipe: "1,1:8" }, gunpowder: { amount: 0, recipe: "1,1:5" } },
            Furnace: { level: 4, storage: { iron: 500000, bronze: 75000, coal: 50000, salt: 50000, steel: 50000, cobalt: 0, tungsten: 0, oil: 0 }, capacity: { iron: 2500000, bronze: 750000, coal: 250000, salt: 250000, steel: 250000, cobalt: 100000, tungsten: 100000, oil: 25000 } },
            Indus: { steamEngine: { count: 0 }, gear: { count: 0 }, factory: { count: 0 }, BORA: { count: 0 } },
            ArmedForces: 0, Army: 0, Navy: 80, Airforce: 0, Research: { multiplier: 1 }
        }
    },

    NewRomanUnion: {
        CountryDesc: "Join the new roman union.",
        CountryType: ["Liberal", "Technocracy", "Expansionist", "Industrialist"],
        Gold: 52.12,
        GoldOre: 0.0,
        GoldOreGain: 0.0,
        GoldPerCapita: 0.01,
        TaxPercent: 5.0,
        CitizenHappiness: { value: 85.0, baseGain: 0.0, periodicGain: 0.0 },
        CitizenAnger: { value: 45.0, baseGain: 0.0, periodicGain: 5.0, divisor: 1.0 },
        Civilians: { count: 791.0, baseGain: 60.0, accel_t2: 5.0, percentBonus: 5.0, t2Cost: 50.0 },
        Ore: { iron: 0, copper: 1160, tin: 1160, coal: 0, salt: 0, sulfur: 0, level: 0, variance: "+65.0%" },
        Has: { 
            list: ["copper","tin"], 
            Alloys: { steel: { amount: 0, recipe: "10,1:0" }, bronze: { amount: 0, recipe: "1,1:1" }, gunpowder: { amount: 0, recipe: "1,1:1" } }, 
            Furnace: { level: 0, storage: { iron: 0, bronze: 0, coal: 0, salt: 0 }, capacity: { iron: 10000, bronze: 1000, coal: 500, salt: 500 } }, 
            Indus: { steamEngine: { count: 0 }, gear: { count: 0 }, factory: { count: 0 }, BORA: { count: 0 } }, 
            ArmedForces: 0, Army: 0, Navy: 0, Airforce: 0, 
            Research: { multiplier: 1.5 } },
    },

    Fish: {
        CountryDesc: "Number go up, green line ascends",
        CountryType: ["Anarcho-Capitalist", "Oligarchy", "Naturalist", "gold^2"],
        Gold: 7.22,
        GoldOre: 0.0,
        GoldOreGain: 0.0,
        GoldPerCapita: 1.15,
        TaxPercent: 9.0,
        CitizenHappiness: { value: 73.0, baseGain: 0.0, periodicGain: 0.0 },
        CitizenAnger: { value: 0.0, baseGain: 0.0, periodicGain: 0.0, divisor: 1.0 },
        Civilians: { count: 551.0, baseGain: 3.0, accel_t2: 3.0, percentBonus: 0.0, t2Cost: 100.0 },
        Ore: { iron: 119, copper: 429, tin: 336, coal: 429, salt: 0, sulfur: 3, level: 5, variance: "+-64.0%" },
        Has: { 
            list: ["iron","copper","tin","coal","sulfur"], Alloys: { steel: { amount: 0, recipe: "10,1:0" }, bronze: { amount: 0, recipe: "1,1:1" }, gunpowder: { amount: 0, recipe: "1,1:1" } }, 
            Furnace: { level: 0, storage: { iron: 0, bronze: 0, coal: 0, salt: 0 }, capacity: { iron: 10000, bronze: 1000, coal: 500, salt: 500 } }, 
            Indus: { steamEngine: { count: 0 }, gear: { count: 0 }, factory: { count: 0 }, BORA: { count: 0 } }, 
            ArmedForces: 0, Army: 0, Navy: 0, Airforce: 0, Research: { multiplier: 0.8 } }
    },

};
