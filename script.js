const form = document.querySelector('form')
form.addEventListener('submit',(event)=>{
    event.preventDefault();

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('.result');

    if(height === '' || height <0 || isNaN(height))
    {
        result.innerHTML = `<span>You have entered a invalid height : ${height}</span>`
    }
    else if(weight == '' || weight <0 || isNaN(weight))
    {
        result.innerHTML = `<span>You have entered a invalid weight : ${weight}</span>`
    }
    else{
        const bmi = (weight/(height*height/10000)).toFixed(2);
        if(bmi<18.6)
        {
            result.innerHTML = `<span>Your BMI is under weight : ${bmi}</span>`
        }
        else if(bmi > 18.6 & bmi<24.9)
        {
            result.innerHTML = `<span>Your BMI is normal : ${bmi}</span>`
        }
        else{
            result.innerHTML = `<span>Your BMI is over weight : ${bmi}</span>`
        }
    }

})