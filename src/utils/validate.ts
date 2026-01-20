//função de validação

import type { User } from "../types/User"; //type

type Error = { //objeto com uma chave e um valor, tipados como string
    [key: string]: string;
};

export const validate = (data: User) => { 
    // ao ser executada, vai receber data (objeto) lá do form, e analisar as propriedades abaixo.

    const errors: Error = {}

    //analise para validação
    if (!data.name) {
        errors["name"] = "O nome é obrigatório";  // errors["name"] é Igual a erros.name, que recebe a string "O nome é obrigatório"
    };

    if (!data.email) {
        errors["email"] = "O e-mail é obrigatório";  
    };

    if (!data.agree) {
        errors["agree"] = "Você precisa concordar com os termos";  
    }



    return errors; //retorna o objeto criado acima, 
    // contendo os erros para q seja feito algo

}
