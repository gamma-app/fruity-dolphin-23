import { faSmile, faCheckCircle, faHeart, faQuestion, faTimesSquare, faThumbsUp } from "@fortawesome/pro-solid-svg-icons";
export const ReactionsConfig = {
    heart: {
        name: "Heart",
        icon: faHeart,
        colorScheme: "pink",
    },
    question: {
        name: "Question",
        icon: faQuestion,
        colorScheme: "orange",
    },
    smile: {
        name: "Smile",
        icon: faSmile,
        colorScheme: "blue",
    },
    thumbsUp: {
        name: "Thumbs Up",
        icon: faThumbsUp,
        colorScheme: "purple",
    },
    approve: {
        name: "Approve",
        icon: faCheckCircle,
        colorScheme: "green",
    },
    disapprove: {
        name: "Disapprove",
        icon: faTimesSquare,
        colorScheme: "red",
    }
}
