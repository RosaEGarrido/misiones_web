export type Pelicula ={
    id: string;
    titulo: string;
    anio: number;
    director: string;
};

const almacen = globalThis as typeof globalThis & { __peliculas?: Pelicula[] };

export const peliculas = (almacen.__peliculas ??= [
    {id: "1", titulo: "El Padrino", anio: 1972, director: "Francis Ford Coppola"},
    {id: "2", titulo: "Blade Runnner", anio: 1982, director: "Ridley Scott"},
    {id: "3", titulo: "Pulp Fiction", anio: 1994, director: "Quentin Tarantino"},
    {id: "4", titulo: "Los otros", anio: 2001, director: "Alejandro Amenábar"},
    {id: "5", titulo: "Lo imposible", anio: 2012, director: "Juan Antonio Bayona"},
]);