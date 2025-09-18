// console.log('videofrom js');

const loadCategory = () =>{
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
    .then(res=>res.json())
    .then(data=>displayCategory(data.categories))
    .catch(error=>console.log('Error is happening'));
}

    function removeActiveClass() {
    const activeButtons = document.getElementsByClassName("active");
    for (let btn of activeButtons) {
    btn.classList.remove("active");
    }
    }

const loadCategoryvideos = (id) =>{
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
    .then(res=>res.json())
    
    .then(data=>{
    removeActiveClass();    
    const activeBtn=document.getElementById(`btn-${id}`)
    activeBtn.classList.add("active")
    
    displayvideos(data.category)
    })
    .catch(error=>console.log('Error is happening'));
}

const loadvideos = (searchText="") =>{
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
    .then(res=>res.json())
    .then(data=>displayvideos(data.videos))
    .catch(error=>console.log('Error is happening'));
}
    const loadVideoDetails = (videoId) => {
    console.log(videoId);
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;
    fetch(url)
    .then((res) => res.json())
    .then((data) => displayDetails(data.video));
    };
const displayDetails=(video) =>{
    console.log(video);
    const detailcontainer=document.getElementById('modal-content')
    // way -1
    //document.getElementById('showModalData').click();
    // way-2:
    document.getElementById('CustomModal').showModal();
    detailcontainer.innerHTML=`
    <p>
    ${video.description}
    </p>
    `

}

const displayCategory= (categories) =>{
categories.forEach((item) =>{

    const categoryContainer=document.getElementById('categories');

    const buttonContainer=document.createElement('div')
    buttonContainer.innerHTML=`
    <button id="btn-${item.category_id}" onclick="loadCategoryvideos(${item.category_id})" class="btn category-btn"> 
    ${item.category}
    
    </button>

    `
    categoryContainer.append(buttonContainer)
})
    
}

function gettime(time){
    const hour=parseInt(time/3600);
    let remainder= time % 3600;
    const minute=parseInt(remainder/60);
    second=remainder % 60;

    return `${hour} hour ${minute} minute ${second} ago`;
}
const displayvideos= (videos) =>{

const videoContainer=document.getElementById('videos');

videoContainer.innerHTML="" ; 
if(videos.length===0){
videoContainer.classList.remove("grid")    
videoContainer.innerHTML=`
<div class="min-h-[300px] flex flex-col gap-5 justify-center items-center ">
<img src="assets/Icon.png"/>
<h2 class="text-center text-xl font-bold">
No Contents here in this categories
</h2>
</div>
`
;
return ; 
}else{
videoContainer.classList.add("grid");
}

videos.forEach((video) =>{

    

    const card =document.createElement('div')
    card.classList="card card-compact"

    card.innerHTML=`
    <figure class="h-[200px] relative">
    <img
        src=${video.thumbnail}
        class="h-full w-full object-cover"
        />
        ${video.others.posted_date?.length===0 ? "":`<span class=" absolute bottom-2 text-xs bg-black right-2 p-1 text-white ">${gettime(video.others.posted_date)}</span> `}

    </figure>
    <div class="px-0 py-2 flex gap-5">
    <div>
    <img class="h-10 w-10 rounded-full object-cover" src=${video.authors[0].profile_picture} />
    </div>

    <div>
    <h2 class="font-bold">${video.title}</h2>
    <div class="flex items-center gap-2">
    <p>${video.authors[0].profile_name}</p>
    ${video.authors[0].verified===true ? `  
    <img class="w-5" src="https://img.icons8.com/?size=96&id=D9RtvkuOe31p&format=png"/>
        ` :""}
    </div>
    
    <p><button onclick=loadVideoDetails('${
        video.video_id
    }') class="btn btn-block">Show Details</button></p>

    </div>


    </div>

    `
    videoContainer.append(card)



})
    
}

document.getElementById("search-input").addEventListener("keyup",(e)=>{
loadvideos(e.target.value);
})

loadCategory();
loadvideos();

