function twoSum(nums: number[], target: number): number[] {

    for(let n:number = 0; n < nums.length; n = n + 1){
        let r:number = target - nums[n];

        for(let i:number = 0; i < nums.length; i++){
            if(r === nums[i]){
                if(i != n){
                    return [n, i]
                }
            }
        }
    }
    return [];
};