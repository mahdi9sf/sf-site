

// contact_values_anim();
// header_links();
// rainbow_text('SF_text')
loading_transition()
menu_list()
menu()
lang_selection()
somevalue();
rainbow_text('sf-title')
contact_hover()

document.getElementById('contact_btn').addEventListener('click', (e) => {
    const mainbody = document.getElementsByClassName('main-body_')[0];
    mainbody.scrollTo({ top: document.getElementById('contact').offsetTop, behavior: "smooth" })
})


function contact_hover() {
    const elements = document.querySelectorAll('.main-container_ .right_ .main-body_ #contact .contacts_ div');

    elements.forEach((element) => {
        element.addEventListener('mouseenter', function () {
            const e = document.querySelector(`.main-container_ .right_ .main-body_ #contact .contacts_ .${element.className} img`)
            console.log(e);
            e.style.border = '3px double rgba(0, 221, 255, 0.051)';
            element.style.border = '5px double rgba(0, 221, 255, 0.101)';
            element.style.transform = 'scale(1.05)'
            e.style.backgroundColor = 'rgba(0, 221, 255, 0.041)'
        })
        element.addEventListener('mouseleave', function () {
            const e = document.querySelector(`.main-container_ .right_ .main-body_ #contact .contacts_ .${element.className} img`)

            element.style.cssText = '';
            e.style.cssText = '';
        })
    })
}

function lang_selection() {
    const langSelection = document.querySelector('.lang-selection_');
    const faButton = langSelection.querySelector('.fa_');
    const enButton = langSelection.querySelector('.en_');

    faButton.addEventListener('click', function () {
        faButton.classList.add('lang-selected_');
        enButton.classList.remove('lang-selected_');
    });

    enButton.addEventListener('click', function () {
        enButton.classList.add('lang-selected_');
        faButton.classList.remove('lang-selected_');
    });
}

function menu() {
    const menu = document.getElementsByClassName('hidden-buttons_')[0].children;

    for (let i = 0; i < menu.length; i++) {
        const element = menu[i];
        element.addEventListener('click', function () {
            const main_body = document.getElementsByClassName('main-body_')[0];
            const clickedClass = element.className;
            const target = document.getElementById(clickedClass)

            const scrollPosition = target.offsetTop - (window.innerHeight / 2 - window.innerHeight / 4);
            main_body.scrollTo({ top: scrollPosition, behavior: "smooth" });
        });
    }
}

function menu_list() {
    const ielement = document.querySelector('.main-container_ .right_ nav .menu_ > img')
    const element = document.querySelector('.main-container_ .right_ nav .menu_');
    ielement.addEventListener('click', function () {
        if (element.style.maxHeight == '60px') {
            element.style.maxHeight = '400px';
            element.style.overflow = 'auto'
        } else {
            element.style.maxHeight = '60px';
            element.style.overflow = 'hidden';
        }
    })
}

function loading_transition() {
    {
        const elements = document.querySelectorAll('.main-container_ .left_ .expertise_ .line_ .value-line_');
        elements.forEach((element) => {
            switch (element.parentElement.parentElement.className) {
                case 'e1_':
                    element.style.width = '70%';
                    break;
                case 'e2_':
                    element.style.width = '90%';
                    break;
                case 'e3_':
                    element.style.width = '90%';
                    break;
                case 'e4_':
                    element.style.width = '65%';
                    break;
            }
        })
    }
    // {
    //     const elements = document.querySelectorAll('.main-container_ .right_ .main-body_ #about .expertise_ .progress .progress-bar');
    //     elements.forEach((element) => {
    //         switch (element.parentElement.parentElement.className) {
    //             case 'html_':
    //                 element.style.width = '90%';
    //                 break;
    //             case 'css_':
    //                 element.style.width = '65%';
    //                 break;
    //             case 'javascript_':
    //                 element.style.width = '70%';
    //                 break;
    //             case 'lua_':
    //                 element.style.width = '90%';
    //                 break;
    //             case 'bootstrap_':
    //                 element.style.width = '50%';
    //                 break;
    //         }
    //     })
    // }
};

function contact_values_anim() {
    const object = document.getElementsByClassName("contact_values")[0].children;

    for (let i = 0; i < object.length; i++) {
        object[i].style.transition = "transform 0.3s, box-Shadow 0.3s";

        object[i].addEventListener("mouseenter", function () {
            object[i].style.transform = "scale(1.05, 1.05)";
            object[i].style.boxShadow = "0 0 30px rgba(180, 180, 180, 0.618)";
        });
        object[i].addEventListener("mouseleave", function () {
            object[i].style.transform = "scale(1, 1)";
            object[i].style.boxShadow = "0 0 0 black";
        });
    }
}

function header_links() {

    {
        const object = document.getElementById("home_link");
        object.addEventListener("click", function () {
            const target = document.getElementsByClassName("home")[0];

            const scrollPosition = target.offsetTop - (window.innerHeight / 2 - window.innerHeight / 4);
            window.scrollTo({ top: scrollPosition, behavior: "smooth" });
        });
    }
    {
        const object = document.getElementById("contact_link");
        object.addEventListener("click", function () {
            const target = document.getElementsByClassName("contact")[0];

            const scrollPosition = target.offsetTop - (window.innerHeight / 2 - window.innerHeight / 4);
            window.scrollTo({ top: scrollPosition, behavior: "smooth" });
        });
    }
}

function shaperotate() {
    const object = document.getElementById("main");
    object.style.transition = "all 0.1s";
    object.addEventListener("mousemove", function (e) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;

        object.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    object.addEventListener("mouseleave", function () {
        object.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
}

function rainbow_text(id) {
    const element = document.getElementById(id)
    element.style.transition = 'text-Shadow 2s, color 2s'
    element.style.fontSize = '1.2em'

    const colornumbers = [100, 255];

    setInterval(() => {
        const random = colornumbers[Math.floor(Math.random() * colornumbers.length)];
        element.style.textShadow = `5px 5px 15px rgb(${getRandomInt(0, 100)}, ${getRandomInt(0, 255)}, ${getRandomInt(0, 255)})`
        element.style.color = `rgb(${random}, ${random}, ${random})`
    }, 1000);
}

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
}

function somevalue() {
    var fa = {
        t1: 'sfksdfjskldfjsdlkfjsflkdsf klsf jlksajflksaj f;lksjf sdkl;fj sdklfj sdlkf'
    }
}