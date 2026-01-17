const testimonals = [
  {
    testimg: "./img/img2.jpg",
    msg: `Working with Haland on the recent product launch campaign was a true
        pleasure.Their strategic thinking and ability to translate complex
        marketing goals into actionable plans were instrumental in achieving
        record-breaking sales figures. They consistently delivered innovative
        ideas and effectively managed a diverse team, making them a valuable
        asset to any marketing department`,
    testName: "Justin Shaifer",
  },
  {
    testimg: "./img/img3.jpg",
    msg: `I've had the opportunity to collaborate with Vinicius on several complex software development projects, and their technical proficiency and problem-solving abilities are truly exceptional. They consistently deliver high-quality code on time, even under tight deadlines, and are always willing to share their knowledge to help others on the team.`,
    testName: "Olly Molly",
  },
  {
    testimg: "./img/img4.jpg",
    msg: `Sabrish has a remarkable knack for building strong client relationships and consistently exceeding sales targets. Their dedication to understanding customer needs and their ability to tailor solutions to those needs has been key to their success. I highly recommend them to anyone looking for a reliable and results-oriented sales professional`,
    testName: "Stefan Josep",
  },
  {
    testimg: "./img/img1.jpg",
    msg: ` As a project manager, Rodrygo stands out for their exceptional ability
        to keep complex projects on track and deliver successful outcomes. Their
        strong leadership skills, combined with meticulous planning and
        effective communication, ensure seamless execution even in demanding
        environments.`,
    testName: "Simon Robben",
  },
];

let image = document.getElementById("image");
let testimonal = document.getElementById("testimonals");
let by = document.getElementById("by");

let i = 0;

function change(value) {
  image.src = testimonals[value].testimg;
  testimonal.innerHTML = testimonals[value].msg;
  by.innerHTML = testimonals[value].testName;
}

interval = setInterval(() => {
  if (i > testimonals.length - 1) {
    i = 0;
  } else {
    change(i);
    i++;
  }
}, 5000);
