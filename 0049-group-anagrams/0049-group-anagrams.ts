function groupAnagrams(strs: string[]): string[][] {
    const groups = new Map<string, string[]>();

    for(const word of strs){
        const x:string = word.split('').sort().join('');

        const box:string[] = groups.get(x) ?? [];
        box.push(word);
        groups.set(x, box)
    }
    return [...groups.values()]
};