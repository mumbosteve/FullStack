let lunches = [];

function addLunchToEnd(arr,lunch){
  arr.push(lunch);
  console.log(`${lunch} added to the end of the lunch menu.`);
  return arr;
}

function addLunchToStart(arr,lunch){
  arr.unshift(lunch);
  console.log(`${lunch} added to the start of the lunch menu.`);
  return arr;
}

function removeLastLunch(arr){
  if(arr.length > 0){
  const lunch = arr.pop();
  console.log(`${lunch} removed from the end of the lunch menu.`);
  }else{
    console.log("No lunches to remove.");
  }

  return arr;
}

function removeFirstLunch(arr){
  if(arr.length > 0){
  const lunch = arr.shift();
  console.log(`${lunch} removed from the start of the lunch menu.`);
  }else{
    console.log("No lunches to remove.");
  }

  return arr;
}

function getRandomLunch(arr){
  if(arr.length > 0){
  const randomNum = Math.floor(Math.random() * arr.length);;
  console.log(`Randomly selected lunch: ${arr[randomNum]}`);
  }else{
    console.log(`No lunches available.`)
  }
}

function showLunchMenu(arr){
  if(arr.length > 0){
    console.log(`Menu items: ${arr.join(", ")}`);
  }else{
    console.log("The menu is empty.");
  }
}

    addLunchToEnd(lunches, "Grilled Chicken Salad");
    addLunchToStart(lunches, "Beef Tacos");
    showLunchMenu(lunches);