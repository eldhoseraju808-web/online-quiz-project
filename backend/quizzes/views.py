from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Quiz, Question, Result
from .serializers import QuizSerializer, QuestionSerializer
from .models import PracticeQuiz, PracticeQuestion
from django.shortcuts import get_object_or_404


# =========================
# Teacher creates quiz
# =========================
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_quiz(request):
    user = request.user
    if user.role != 'teacher':
        return Response({'error': 'Only teachers can create quizzes'}, status=403)

    data = request.data
    quiz = Quiz.objects.create(
        title=data.get('title'),
        topic=data.get('topic'),
        time_limit=data.get('time_limit', 60),  # ⏱ important
        teacher=user
    )



    return Response({
        'message': 'Quiz created',
        'quiz_id': quiz.id
    })



# =========================
# Teacher adds questions
# =========================
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_question(request, quiz_id):
    user = request.user
    if user.role != 'teacher':
        return Response({'error': 'Only teachers can add questions'}, status=403)

    try:
        quiz = Quiz.objects.get(id=quiz_id, teacher=user)
    except Quiz.DoesNotExist:
        return Response({'error': 'Quiz not found or not yours'}, status=404)

    data = request.data
    print("📥 Received data:", data)

    required = ['question_text', 'option_a', 'option_b', 'option_c', 'option_d', 'correct_option']
    for field in required:
        if not data.get(field):
            return Response({ "error": f"{field} is required" }, status=400)

    if data['correct_option'] not in ['A', 'B', 'C', 'D']:
        return Response({ "error": "correct_option must be A/B/C/D" }, status=400)

    question = Question.objects.create(
        quiz=quiz,
        question_text=data['question_text'],
        option_a=data['option_a'],
        option_b=data['option_b'],
        option_c=data['option_c'],
        option_d=data['option_d'],
        correct_option=data['correct_option']
    )

    return Response({
        "message": "Question added successfully",
        "question_id": question.id
    })


# =========================
# Student: list quizzes
# =========================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_quizzes(request):
    quizzes = Quiz.objects.all()
    serializer = QuizSerializer(quizzes, many=True)
    return Response(serializer.data)


# =========================
# Student: get quiz questions
# =========================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_quiz_questions(request, quiz_id):
    try:
        quiz = Quiz.objects.get(id=quiz_id)
    except Quiz.DoesNotExist:
        return Response({'error': 'Quiz not found'}, status=404)

    serializer = QuestionSerializer(quiz.questions.all(), many=True)
    return Response({
        'quiz': quiz.title,
        'time_limit': quiz.time_limit,   # ⏱ send timer to frontend
        'questions': serializer.data
    })



# =========================
# Student submits result
# =========================
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_result(request, quiz_id):
    Result.objects.create(
        user=request.user,
        quiz_id=quiz_id,
        score=request.data.get("score"),
        total=request.data.get("total")
    )
    return Response({"message": "Result saved"})


# =========================
# Leaderboard
# =========================
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def leaderboard(request, quiz_id):
    results = Result.objects.filter(quiz_id=quiz_id).order_by('-score', 'submitted_at')
    return Response([
        {
            "user": r.user.username,
            "score": r.score,
            "total": r.total
        } for r in results
    ])




# 🔴 Teacher deletes their own quiz
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_quiz(request, quiz_id):
    user = request.user
    if user.role != 'teacher':
        return Response({'error': 'Only teachers can delete quizzes'}, status=403)

    try:
        quiz = Quiz.objects.get(id=quiz_id, teacher=user)
    except Quiz.DoesNotExist:
        return Response({'error': 'Quiz not found'}, status=404)

    quiz.delete()
    return Response({'message': 'Quiz deleted successfully'})


# 📊 Teacher views all results of a quiz
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def teacher_all_results(request):
    user = request.user
    if user.role != 'teacher':
        return Response({'error': 'Only teachers can view this'}, status=403)

    results = Result.objects.filter(quiz__teacher=user).select_related('quiz', 'user').order_by('-score')

    data = []
    rank = 1
    for r in results:
        data.append({
            "quiz": r.quiz.title,
            "student": r.user.username,
            "score": r.score,
            "total": r.total,
            "rank": rank
        })
        rank += 1

    return Response(data)



@api_view(['GET'])
@permission_classes([IsAuthenticated])
def teacher_quizzes(request):
    user = request.user
    if user.role != 'teacher':
        return Response({'error': 'Only teachers can view this'}, status=403)

    quizzes = Quiz.objects.filter(teacher=user).order_by('-created_at')
    serializer = QuizSerializer(quizzes, many=True)
    return Response(serializer.data)





@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_practice_quiz(request):
    data = request.data
    quiz = PracticeQuiz.objects.create(
        user=request.user,
        topic=data.get("topic"),
        time_limit=data.get("time_limit", 60)
    )

    for q in data.get("questions", []):
        PracticeQuestion.objects.create(
            quiz=quiz,
            question_text=q["question_text"],
            option_a=q["option_a"],
            option_b=q["option_b"],
            option_c=q["option_c"],
            option_d=q["option_d"],
            correct_option=q["correct_option"]
        )

    return Response({"message": "Practice quiz saved"})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_practice_quizzes(request):
    quizzes = PracticeQuiz.objects.filter(user=request.user).order_by('-created_at')
    return Response([
        {
            "id": q.id,
            "topic": q.topic,
            "time_limit": q.time_limit,
            "total_questions": q.questions.count()
        } for q in quizzes
    ])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def practice_questions(request, quiz_id):
    quiz = PracticeQuiz.objects.get(id=quiz_id, user=request.user)
    return Response({
        "topic": quiz.topic,
        "time_limit": quiz.time_limit,
        "questions": [
            {
                "id": q.id,
                "question_text": q.question_text,
                "option_a": q.option_a,
                "option_b": q.option_b,
                "option_c": q.option_c,
                "option_d": q.option_d,
                "correct_option": q.correct_option
            } for q in quiz.questions.all()
        ]
    })





@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_practice_quiz(request, quiz_id):
    quiz = get_object_or_404(PracticeQuiz, id=quiz_id, user=request.user)
    quiz.delete()
    return Response({"message": "Practice quiz deleted successfully"})





