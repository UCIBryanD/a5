export interface AmiiboResponse {
    name:string;
    character:string;
    amiiboSeries:string;
    gameSeries:string;
    imgwebp:string;
    release: {
        au:string;
        eu:string;
        jp:string;
        na:string;
    }
    type:string;
    head:string;
    tail:string;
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
        this.id = this.head + this.tail;
    }
}