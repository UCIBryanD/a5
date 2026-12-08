const GameConsoles = {
    games3DS: "games3DS",
    gamesWiiU: "gamesWiiU",
    gamesSwitch: "gamesSwitch",
    gamesSwitch2: "gamesSwitch2"
}

export interface customMap {
    [key:string]: any;
}

export interface AmiiboUsageResponse {
    amiiboUsage:{
        Usage:string,
        write:boolean
    }[];
    gameID:string[];
    gameName:string;
}

export interface AmiiboResponse {
    name:string;
    character:string;
    amiiboSeries:string;
    gameSeries:string;
    imgwebp:string;
    release: {
        au:string|null;
        eu:string|null;
        jp:string|null;
        na:string|null;
    }
    type:string;
    head:string;
    tail:string;
    games3DS:AmiiboUsageResponse[]|null;
    gamesWiiU:AmiiboUsageResponse[]|null;
    gamesSwitch:AmiiboUsageResponse[]|null;
    gamesSwitch2:AmiiboUsageResponse[]|null;
    games:customMap;
    [key:string]: any;

}

export class Amiibo {
    name:string = "namePlaceholder";
    character:string = "characterPlaceholder";
    amiiboSeries:string = "aseriesPlaceholder"
    gameSeries:string = "gseriesPlaceholder";
    imageUrl:string = "";
    release:{} = {};
    type:string = "typePlaceholder";
    head:string = "";
    tail:string = "";
    id:string = "";
    games:customMap = {}

    constructor(objectModel:AmiiboResponse) {
        //console.log(objectModel);
        this.name = objectModel["name"];
        //console.log(this.name);
        this.character = objectModel["character"];
        this.amiiboSeries = objectModel["amiiboSeries"];
        this.gameSeries = objectModel["gameSeries"];
        this.imageUrl = objectModel["imgwebp"];
        this.release = objectModel["release"];
        this.type = objectModel["type"];
        this.head = objectModel["head"];
        this.tail = objectModel["tail"];
        //console.log(Object.keys(GameConsoles));
        
        Object.keys(GameConsoles).forEach(gameconsole => {
            if (objectModel.hasOwnProperty(gameconsole)) {
                //console.log("yes prop " + gameconsole);
                //const objm = JSON.parse(objectModel);
                //const v = objectModel[gameconsole];
                this.games[gameconsole] = [];
                for (let i = 0; i < objectModel[gameconsole].length; ++i) {
                    this.games[gameconsole].push(new AmiiboUsage(objectModel[gameconsole][i]));
                }
            }
        });
        this.id = this.head + this.tail;
    }


    getGames():customMap {
        //console.log("Custom Map");
        //console.log(this.games);
        return this.games;
    }

    getRelease():customMap {
        return this.release;
    }
}

export class AmiiboUsage {
    amiiboUsage:string;
    gameID:string[];
    gameName:string;
    constructor(objectModel:AmiiboUsageResponse) {
        //console.log("Model");
        //console.log(objectModel);
        this.amiiboUsage = objectModel["amiiboUsage"][0]["Usage"];
        this.gameID = objectModel["gameID"];
        this.gameName = objectModel["gameName"];
    }

    getName():string {
        return this.gameName;
    }

    getUsage():string {
        return this.amiiboUsage;
    }
}