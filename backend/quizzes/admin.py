from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Quiz, Question, Result

@admin.register(Quiz)
class QuizAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "topic", "teacher", "created_at")
    search_fields = ("title", "topic", "teacher__username")

@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
    list_display = ("id", "quiz", "question_text", "correct_option")
    search_fields = ("question_text",)
    list_filter = ("quiz",)

@admin.register(Result)
class ResultAdmin(admin.ModelAdmin):
    list_display = ("id", "quiz", "user", "score", "total", "submitted_at")
    search_fields = ("quiz__title", "user__username")
    list_filter = ("quiz",)
