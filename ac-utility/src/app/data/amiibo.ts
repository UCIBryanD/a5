interface AmiiboResponse {
    name:string;
    character:string;
    amiiboSeries:string;
    gameSeries:string;
    image:string;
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

    constructor(objectModel:AmiiboResponse) {
        this.name = objectModel["name"];
        this.character = objectModel["character"];
        this.amiiboSeries = objectModel["amiiboSeries"];
        this.gameSeries = objectModel["gameSeries"];
        this.imageUrl = objectModel["image"];
        this.release = objectModel["release"];
        this.type = objectModel["type"];
        this.head = objectModel["head"];
        this.tail = objectModel["tail"];
    }
}