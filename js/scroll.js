document.addEventListener("DOMContentLoaded", ()=>{

//[봄,여름,가을,겨울] ...연산자 (스프레드 연산자)는 콜렉션을 배열로 전환한다.(Array.from 과 기능이 같음).

const seasons = [ ...document.querySelectorAll('main section') ];  //HTML Collection

        
    seasons.forEach (( i, j ) => { //i=value 는 각 seasons이 들어 있음

        // 각각 휠 "이벤트"가 발생하면 addEventlistener를 쓴다
        i.addEventListener( "wheel", e => {  //매개변수1, //매개변수2 or (함수)

            //기본동작을 무효화 시켜야함.왜? 한장면씩 한번에 보기를 할건데, 기본 스크롤 기능은 조금씩만 움직이기 때문에 무효화 시켜야함 그것은 (preventDefault(); 를 써서 무력화 시킴.)
            e.preventDefault();

            //휠을 올리거나 내렸을 때의 휠 Y좌표를 가져온다.
            let d = e.deltaY; // || e.wheelDelta; // wheel 동작을 시켰을 때 e의 y좌표를 가져와서 d 변수에 넣는다.

            //스크롤 바의 윗쪽 Y값(스크롤 위치)
            let y = window.scrollY;
          
            
            //[봄,여름,가을,겨울]의 인덱스
            let c = seasons[ j ];

            //휠을 아래로 내릴 때,

            if (d > 0){ // 보는 페이지를 기준으로 페이지가 아래로 내려 간다면 nextElementSibling
                let n = c.nextElementSibling;

                if ( n ) y = n.getBoundingClientRect().top + y;//넓이 높이 위치를 반응형으로 얻어냄. (겨울의 탑의 높이) let y = window.scrollY; 을 가져와 더해줌.
            }

            //휠을 위로 올릴때,
            else {
                let p = c.previousElementSibling; // 이전 형제 요소
                if ( p ) y = p.getBoundingClientRect().top + y;
                            
            }

            //부드럽게 위치 이동
            window.scrollTo({  //scrollTo({키1:값, 키2값})

                top: y , 
                behavior : "smooth" // 오브젝트형으로 적는 것 //(스무스 문자열)

            });
        });
    }); 
});//////////////끝