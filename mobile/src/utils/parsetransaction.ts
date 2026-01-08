
type transactionType = 'income' | 'expence';

type parsedTransaction = {
    amount : number | null;
    type : transactionType;
    category : string;
    confidence : number;
};

const expenceWords = [ 'bought', 'sold', 'gave', 'spent', 'paid'];
const incomeWords = [ 'earned', 'recieved', 'got', 'sold'];

const categoryMap :Record<string, string[]> = {
    food : ['drinks', 'breakfast', 'lunch', 'super','snack'],
    transport :['boda', 'taxi', 'transport', 'fuel'],
    shopping :['clothes', 'shoes', 'shopping', ''],
    rent :['rent', 'house']
    
};

export function parsedTransaction(Text: string):parsedTransaction{
   
     const normalized = Text
    .toLowerCase()
    .replace(/,/g, "")
    .trim();

    // detect type 
      let type:transactionType ='income';

      if (incomeWords.some(word => normalized.includes(word))) {
    type = "income";
  }

  // extract amount
  const amountMatch = normalized.match(/\d+/);
  const amount = amountMatch ? Number(amountMatch[0]) : null; 

  // detect categories

  let category = 'Others'

   for (const key in categoryMap) {
    if (categoryMap[key].some(word => normalized.includes(word))) {
      category = key;
      break;
    }
  };

  //  Confidence score
  let confidence = 0.3;
  if (amount !== null) confidence += 0.3;
  if (category !== "other") confidence += 0.2;
  if (type) confidence += 0.2;

  
  return {
    amount,
    type,
    category,
    confidence,

  };
};