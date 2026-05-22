import { getMongooseModel, poleImieRequired, poleNazwiskoRequired, poleEmailUnique, poleAktywny, poleDoswiadczenie, getForeignKey } from './db.js';

const NauczycielModel = getMongooseModel(
	'nauczyciele',
	{
		imie: poleImieRequired,
		nazwisko: poleNazwiskoRequired,
		email: poleEmailUnique,
		aktywny: poleAktywny,
		doswiadczenie: poleDoswiadczenie,
		id_szkoly: getForeignKey('szkoly')
	}
);


export async function nauczycielLista() {
		const wynik = await NauczycielModel.find()
		if (wynik == "" || !wynik){
		throw console.error("brak nauczycieli");		
	}
	return wynik

}

export async function nauczycielZnajdz(pole,wartosc){
	
	const wynik = await NauczycielModel.findOne({ [pole]: wartosc });

	return wynik;
	
}

export async function nauczycielPobierz(id){
	const wynik = await NauczycielModel.findById(id);
	return wynik;

}