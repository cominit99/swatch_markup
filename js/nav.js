document.addEventListener("DOMContentLoaded", () => {

    // 봄, 여름 ,가을 ,겨울 텍스트가 들어있는 <a>
    const $a = [ ...document.getElementsByTagName('a') ];  // collection을 배열처리. 

    // 왼쪽 메뉴 클릭 시 활성화 되도록 한다.

    $a.forEach ( i => {  //forEach는 배열을 풀었음
        i.addEventListener("click", () => {

            // 클릭한 <a>엘리먼트 에서 부모의 부모<ul>를 찾아가서, <ul>에서 바라본 <li>4명 중 클릭한 <a>엘리먼트 가 있는 <li>의 인덱스 번호를 찾아낸다.
            
            //다시 배열로 만들어야 됨. [0,1,2,3]
            const n = [...i.parentElement.parentElement.children].indexOf(i.parentElement); //a 각각각에 대해서기 때문에 ...을 해줌
            
            //사용자가 클릭하면 메뉴의 모든 클래스를 삭제.
            //클릭하지 않은 것은 j
            $a.forEach( j => [...j.classList].forEach(z => j.classList.remove(z)));
            
            //클릭한 <a>에 2개의 클래스를 새로 추가.

            i.classList.add("menuOver" , `m${n+1}`); //m1, m2, m3, m4
        });

    });

    let xx = "사과";

    //휠 동작에 따른 메뉴 <a>활성화
    document.addEventListener("scroll", e => {

        e.preventDefault();

        if (xx === "딸기") return;

        xx = "딸기";
        
        //브라우저 높이 (왜? 화면에 꽉차는 디자인이라서 높이가 필요)(한칸)
        const h1 = window.innerHeight; //window.innerHeight는 스크롤 바의 두께 같은거 빼는 것임.
        
        //스크롤을 내린 또는 올린 후의 높이(네칸)
        const t1 = document.documentElement.scrollTop || document.body.scrollTop; //scrollTop || document.body.scrollTop, scrollTop을 이해할 수 있는 브라우저면 앞에것(scrollTop)을, 이해할 수 없는 브라우저면 document.body.scrollTop으로 처리 하라는 의미.

        //계산_스크롤 높이를 브라우저 높이로 나눈 정수 값_소수점 무시하는 메소드
        //trunc();

        const h = Math.trunc(t1 / h1); //0,1,2,3

        $a.forEach( j => [...j.classList].forEach(z => j.classList.remove(z)));

        const li = document.getElementsByTagName( 'li' ); // 콜렉션

        if ( li[h] ) {
            li[h].querySelector('a').classList.add('menuOver', `m${h+1}`);

            
        };
        xx = "사과";
    });
    

}); //////////////////끝