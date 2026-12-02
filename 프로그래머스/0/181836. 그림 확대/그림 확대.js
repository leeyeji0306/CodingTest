function solution(picture, k) {
    var answer = [];
    for(let i=0; i<picture.length; i++){
        let temp = "";
        for(s of picture[i]){
            temp+=s.repeat(k)
        }
        for(let j =0; j<k; j++){
                    answer.push(temp)

        }
    }
    return answer;
}