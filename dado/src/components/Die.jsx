function Die(params){
    const dados = ["⚀","⚁","⚂","⚃","⚄","⚅"];
    return <span>{dados[params.num]}</span>
}

export default Die;