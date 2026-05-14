

export interface DataType {
  cardId: number;
  name: string;
  number: string;
  exp: string;
  cvv: string;
  type: string;
  backgroundColor: string;
}

const data: DataType[] = [

  {
    cardId: 1,
    name: 'Maria Hashim Bungush',
    number: '1234 5678 9101 1121',
    exp: '12/29',
    cvv: '123',
    type: 'mastercard',
    backgroundColor: 'white',

  },

  {
    cardId: 2,
    name: 'Maria Hashim Bungush',
    number: '1234 5678 9101 1121',
    exp: '12/29',
    cvv: '123',
    type: 'visa',
    backgroundColor: 'white',
   
  },

  {
    cardId: 3,
    name: 'Maria Hashim Bungush',
    number: '1234 5678 9101 1121',
    exp: '12/29',
    cvv: '123',
    type: 'visa',
    backgroundColor: 'white',
   
  },
  
];

export {data};