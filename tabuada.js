function tabu(){
    let nu = document.getElementById('nu1')
    let table = document.getElementById('tabu1')
    if(nu.value.length == 0){
        alert('please, insert a number!')
    } else {
        let numb = Number(nu.value)
        let i = 1
        table.innerHTML = ''
        while(i <= 1000){
            let item = document.createElement('option')
            item.text = `${numb} x ${i} = ${numb*i}`
            item.value = `table${i}`
            table.appendChild(item)
            i++
        }
    }
    
}