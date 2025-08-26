class Tokenizer {

    tokenize(input: string): { tokens: string[], tokenMapping: Record<string, number> } {
        // Tokenization logic
        const tokens: string[] = [];
        const tokenMapping : Record<string, number> = {};
        let inputString = input;
        let len = inputString.length;
        while(true) {
            // nothing to process anymore
            if(len === 0) break;


            const num = Number(this.getRandomNumber(1,Math.floor(inputString.length / 2)))
            const mappingNum = this.getRandomNumber(1,128^8)
            const startIndex = len === inputString.length ? 0 : inputString.length - num
            const endIndex = startIndex + num

            const string = inputString.slice(startIndex, endIndex);
            tokens.push(string);
            tokenMapping[string] = mappingNum;
            inputString = inputString.slice(endIndex, inputString.length)
            len -= num;
        }

        return { tokens, tokenMapping };
    }

    getRandomNumber(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

const tokenizer = new Tokenizer();
const {tokens, tokenMapping} = tokenizer.tokenize("This is a test string.");
