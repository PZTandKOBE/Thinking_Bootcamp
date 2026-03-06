import { createRouter, createWebHistory } from 'vue-router'
import AgeSelection from './views/ageSelection.vue'
import HomePage from './views/HomePage.vue'
import TrainingHub from './views/TrainingHub.vue'
import Day1Training from './views/Day1Training.vue'
import LearningPage from './views/LearningPage.vue'
import ProfilePage from './views/ProfilePage.vue'
import QuestionnairePage from './views/QuestionnairePage.vue'
import LoginPage from './views/LoginPage.vue'
import RegisterPage from './views/RegisterPage.vue'
import EditProfilePage from './views/EditProfilePage.vue'
import WrongAnswerBook from './views/WrongAnswerBook.vue'
import LevelSelection from './views/LevelSelection.vue'
import MathTraining from './views/MathTraining.vue'
import LearningReport from './views/LearningReport.vue'
import BadgePage from './views/BadgePage.vue'
import FavoritePage from './views/FavoritePage.vue'
import QuestionDetailPage from './views/QuestionDetailPage.vue'
import SettingsPage from './views/SettingsPage.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: AgeSelection },
    { path: '/home', component: HomePage },
    { path: '/training', component: TrainingHub },
    { path: '/learning', component: LearningPage },
    { path: '/profile', component: ProfilePage },
    { path: '/questionnaire', component: QuestionnairePage },
    { path: '/day1', component: Day1Training },
    { path: '/login', component: LoginPage },
    { path: '/register', component: RegisterPage },
    { path: '/edit-profile', component: EditProfilePage },
    { path: '/wrong-answer', component: WrongAnswerBook },
    { path: '/level-selection', component: LevelSelection },
    { path: '/math-training', component: MathTraining },
    { path: '/learning-report', component: LearningReport },
    { path: '/badges', component: BadgePage },
    { path: '/favorites', component: FavoritePage },
    { path: '/question-detail', component: QuestionDetailPage },
    { path: '/settings', component: SettingsPage },
  ]
})
