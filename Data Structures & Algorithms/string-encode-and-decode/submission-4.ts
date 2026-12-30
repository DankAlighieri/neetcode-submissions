class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encodedString: string = String("");

        for (let s of strs) {
            encodedString += `${s.length}#${s}`;
        }

        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const palavras: string[] = [];
        let i = 0;

        while (i < str.length) {
            const sep = str.indexOf("#", i);
            const tam = Number(str.slice(i, sep));
            const inicio = sep + 1;
            const fim = tam + inicio;

            palavras.push(str.slice(inicio, fim));
            i = fim;
        }

        return palavras;
    }
}
