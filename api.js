const url = 'https://lxqsaccdbczcfwwveqkw.supabase.co/rest/v1/Products?select=*';
const options = {
    headers: {  
        apikey: 'sb_publishable_-QdRThod9KCNCVeUVXyi6w_kliQ_cSy'

    }
};
const data = await fetch(url, options).then((res) => res.json());

const images = document.querySelectorAll('.produkter img');
images.forEach((img, index) => {
    img.setAttribute('src', data[index].image);
});a

