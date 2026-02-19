from django.urls import path
from .views import (
    create_quiz,
    add_question,
    list_quizzes,
    get_quiz_questions,
    submit_result,
    leaderboard,
    delete_quiz,
    teacher_quizzes,
    teacher_all_results,
    create_practice_quiz,
    my_practice_quizzes,
    practice_questions,
    delete_practice_quiz,
   
)

urlpatterns = [
    path('create/', create_quiz),
    path('add-question/<int:quiz_id>/', add_question),
    path('all/', list_quizzes),
    path('questions/<int:quiz_id>/', get_quiz_questions),
    path('submit-result/<int:quiz_id>/', submit_result),
    path('leaderboard/<int:quiz_id>/', leaderboard),

    # 🔴 Teacher actions
    path('delete/<int:quiz_id>/', delete_quiz),
    path('teacher/quizzes/', teacher_quizzes, name='teacher-quizzes'),
    path('teacher/results/all/', teacher_all_results, name='teacher-all-results'),
    


    path('practice/create/', create_practice_quiz),
    path('practice/my-quizzes/', my_practice_quizzes),
    path('practice/questions/<int:quiz_id>/', practice_questions),
    path('practice/delete/<int:quiz_id>/', delete_practice_quiz),
    
]
