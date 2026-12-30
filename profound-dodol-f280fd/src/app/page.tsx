'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/hooks/use-toast'
import { GraduationCap, Calculator, CheckCircle2, XCircle, BookOpen, TrendingUp, Award, AlertTriangle, ChevronRight, Sparkles, Star, Lock, Unlock } from 'lucide-react'

// أنواع البيانات
type Exam = {
  firstExam: number
  secondExam: number
  hasPractical: boolean
  practicalExam?: number
  finalExam: number
}

type SubjectResult = {
  id: number
  name: string
  totalScore: number
  percentage: number
  passed: boolean
  gpa: number
  unlockedSubjects: string[]
}

type Step = 'welcome' | 'select-subjects' | 'enter-grades' | 'results'

// بيانات المواد (47 مادة)
interface Subject {
  id: number
  name: string
  unlocks: number[]
}

const subjectsData: Subject[] = [
  // اللغة الإنجليزية
  { id: 1, name: 'لغة إنجليزية 1', unlocks: [2] },
  { id: 2, name: 'لغة إنجليزية 2', unlocks: [] },

  // الفيزياء
  { id: 3, name: 'فيزياء', unlocks: [] },

  // الرياضيات والإحصاء
  { id: 4, name: 'رياضيات 1', unlocks: [5, 6] },
  { id: 5, name: 'رياضيات 2', unlocks: [7, 8, 11] },
  { id: 6, name: 'تحليل عددي', unlocks: [9] },
  { id: 7, name: 'بحوث عمليات', unlocks: [] },
  { id: 8, name: 'تحكم حديث', unlocks: [] },
  { id: 9, name: 'احتمالات', unlocks: [19] },

  // مهارات الحاسوب والبرمجة الأساسية
  { id: 10, name: 'مهارات الحاسوب 1', unlocks: [11] },
  { id: 11, name: 'برمجة 1', unlocks: [12] },
  { id: 12, name: 'برمجة 2', unlocks: [13] },
  { id: 13, name: 'خوارزميات 1', unlocks: [17] },
  { id: 14, name: 'تحليل وتصميم النظم', unlocks: [18, 24] },
  { id: 15, name: 'هندسة البرمجيات', unlocks: [] },
  { id: 16, name: 'برمجة غرضية 1', unlocks: [20, 21, 22] },
  { id: 17, name: 'معالجات 1', unlocks: [31, 32] },

  // البرمجة الغرضية والويب
  { id: 20, name: 'برمجة غرضية 2', unlocks: [23] },
  { id: 21, name: 'برمجة ويب', unlocks: [] },
  { id: 22, name: 'معالجات 2', unlocks: [] },
  { id: 23, name: 'معالجة موزعة', unlocks: [] },

  // التحليل، التصميم، وقواعد البيانات
  { id: 24, name: 'تحليل وتصميم النظم', unlocks: [15, 25] },
  { id: 25, name: 'قواعد بيانات', unlocks: [26] },
  { id: 26, name: 'برمجة قواعد بيانات', unlocks: [] },

  // الدارات والإلكترونيات
  { id: 27, name: 'رياضيات متقطعة', unlocks: [28] },
  { id: 28, name: 'دارات منطقية 1', unlocks: [29] },
  { id: 29, name: 'دارات منطقية 2', unlocks: [31] },
  { id: 33, name: 'دارات كهربائية 1', unlocks: [34] },
  { id: 34, name: 'إلكترونية 1', unlocks: [35] },
  { id: 35, name: 'إلكترونية 2', unlocks: [] },

  // بنية الحاسوب والمعالجات
  { id: 31, name: 'بنية الحاسوب 1', unlocks: [32, 40] },
  { id: 32, name: 'بنية الحاسوب 2', unlocks: [] },
  { id: 36, name: 'أجهزة محيطية', unlocks: [] },

  // الشبكات والمعالجة الموزعة
  { id: 40, name: 'شبكات 1', unlocks: [41] },
  { id: 41, name: 'شبكات 2', unlocks: [42, 43] },
  { id: 42, name: 'شبكات لاسلكية', unlocks: [] },
  { id: 43, name: 'شبكات لاسلكية', unlocks: [] },

  // الإشارة والصورة
  { id: 19, name: 'معالجة الإشارة 1', unlocks: [38, 39] },
  { id: 38, name: 'نمذجة ومحاكاة', unlocks: [] },
  { id: 39, name: 'معالجة صورة', unlocks: [] },

  // الخوارزميات، الذكاء، ونظم التشغيل
  { id: 17, name: 'خوارزميات 2', unlocks: [37, 44, 45] },
  { id: 37, name: 'أمن معلومات', unlocks: [] },
  { id: 44, name: 'مترجمات', unlocks: [] },
  { id: 45, name: 'نظم تشغيل 1', unlocks: [46] },
  { id: 46, name: 'نظم تشغيل 2', unlocks: [47] },
  { id: 47, name: 'نظم الزمن الحقيقي', unlocks: [] },
  { id: 48, name: 'ذكاء اصطناعي 1', unlocks: [49] },
  { id: 49, name: 'ذكاء اصطناعي 2', unlocks: [35] },

  // أخرى
  { id: 18, name: 'رؤية الآلة', unlocks: [] },
]

// دوال مساعدة
const calculateSubjectScore = (exam: Exam): number => {
  const first = exam.firstExam || 0
  const second = exam.secondExam || 0
  const practical = exam.hasPractical ? (exam.practicalExam || 0) : 0
  const final = exam.finalExam || 0

  return first + second + practical + final
}

// حساب المعدل النقطي حسب جدول التقديرات الرسمي للجامعات السورية الخاصة
const calculateSubjectGPA = (percentage: number): number => {
  if (percentage < 50) return 0.0

  // جدول التقديرات الرسمي للجامعات السورية الخاصة (نظام Learnata)
  if (percentage >= 98) return 4.00          // A+: 98-100%
  if (percentage >= 95) return 3.75          // A: 95-97%
  if (percentage >= 90) return 3.50          // A-: 90-94%
  if (percentage >= 85) return 3.25          // B+: 85-89%
  if (percentage >= 80) return 3.00          // B: 80-84%
  if (percentage >= 75) return 2.75          // B-: 75-79%
  if (percentage >= 70) return 2.50          // C+: 70-74%
  if (percentage >= 65) return 2.25          // C: 65-69%
  if (percentage >= 60) return 2.00          // C-: 60-64%
  if (percentage >= 55) return 1.75          // D+: 55-59%
  if (percentage >= 50) return 1.50          // D: 50-54%
  return 0.00                               // F: <50%
}

const calculateOverallGPA = (results: SubjectResult[]): { percentage: number; gpa: number } => {
  if (results.length === 0) return { percentage: 0, gpa: 0 }

  const totalScore = results.reduce((sum, r) => sum + r.totalScore, 0)
  const averagePercentage = totalScore / results.length

  // حساب المعدل النقطي من المعدل المئوي
  const gpa = calculateSubjectGPA(averagePercentage)

  return {
    percentage: Math.round(averagePercentage * 100) / 100,
    gpa
  }
}

const getGradeMessage = (average: number): { message: string; color: string; icon: React.ReactNode; bgGradient: string } => {
  if (average >= 90) {
    return {
      message: 'ممتاز جداً، أداء استثنائي! 🌟',
      color: 'text-emerald-600',
      icon: <Award className="w-12 h-12" />,
      bgGradient: 'from-emerald-500 to-teal-500'
    }
  } else if (average >= 80) {
    return {
      message: 'ممتاز، أداء رائع! 👏',
      color: 'text-green-600',
      icon: <Star className="w-12 h-12" />,
      bgGradient: 'from-green-500 to-emerald-500'
    }
  } else if (average >= 70) {
    return {
      message: 'جيد جداً، استمر! 💪',
      color: 'text-blue-600',
      icon: <TrendingUp className="w-12 h-12" />,
      bgGradient: 'from-blue-500 to-cyan-500'
    }
  } else if (average >= 60) {
    return {
      message: 'جيد، بتحسن مستمر 📈',
      color: 'text-indigo-600',
      icon: <TrendingUp className="w-12 h-12" />,
      bgGradient: 'from-indigo-500 to-purple-500'
    }
  } else if (average >= 50) {
    return {
      message: 'ناجح، لكن يمكن التحسين 🎯',
      color: 'text-amber-600',
      icon: <CheckCircle2 className="w-12 h-12" />,
      bgGradient: 'from-amber-500 to-orange-500'
    }
  } else {
    return {
      message: 'لا تستسلم، حاول مرة أخرى 💪',
      color: 'text-rose-600',
      icon: <AlertTriangle className="w-12 h-12" />,
      bgGradient: 'from-rose-500 to-pink-500'
    }
  }
}

const getUnlockedSubjectsForSubject = (subjectId: number): string[] => {
  const subject = subjectsData.find(s => s.id === subjectId)
  if (!subject) return []

  return subject.unlocks.map(id => {
    const unlockedSubject = subjectsData.find(s => s.id === id)
    return unlockedSubject ? unlockedSubject.name : ''
  }).filter(name => name !== '')
}

export default function GPA() {
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState<Step>('welcome')
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<number[]>([])
  const [exams, setExams] = useState<Exam[]>([])
  const [subjectResults, setSubjectResults] = useState<SubjectResult[]>([])

  const handleStartExperience = () => {
    setSelectedSubjectIds([])
    setExams([])
    setSubjectResults([])
    setCurrentStep('select-subjects')
  }

  const handleSubjectToggle = (subjectId: number) => {
    setSelectedSubjectIds(prev => {
      if (prev.includes(subjectId)) {
        return prev.filter(id => id !== subjectId)
      } else if (prev.length < 7) {
        return [...prev, subjectId]
      } else {
        toast({
          title: 'تنبيه',
          description: 'يمكنك اختيار حتى 7 مواد فقط',
          variant: 'destructive',
        })
        return prev
      }
    })
  }

  const handleSubjectsSubmit = () => {
    if (selectedSubjectIds.length === 0) {
      toast({
        title: 'خطأ',
        description: 'يجب اختيار مادة واحدة على الأقل',
        variant: 'destructive',
      })
      return
    }

    // ترتيب المواد حسب المعرف
    const sortedSubjectIds = [...selectedSubjectIds].sort((a, b) => a - b)

    // تهيئة امتحانات فارغة
    setExams(
      sortedSubjectIds.map(() => ({
        firstExam: 0,
        secondExam: 0,
        hasPractical: false,
        practicalExam: 0,
        finalExam: 0,
      }))
    )

    // تحديث قائمة المعرفات المرتبة
    setSelectedSubjectIds(sortedSubjectIds)
    setCurrentStep('enter-grades')
  }

  const handleExamChange = (index: number, field: keyof Exam, value: number | boolean) => {
    const newExams = [...exams]
    newExams[index] = { ...newExams[index], [field]: value }
    setExams(newExams)
  }

  const validateExams = (): boolean => {
    for (let i = 0; i < exams.length; i++) {
      const exam = exams[i]
      const subjectId = selectedSubjectIds[i]
      const subject = subjectsData.find(s => s.id === subjectId)

      if (exam.firstExam < 0 || exam.firstExam > 15) {
        toast({
          title: 'خطأ في ' + subject?.name,
          description: 'علامة المذكرة الأولى يجب أن تكون بين 0 و 15',
          variant: 'destructive',
        })
        return false
      }
      if (exam.secondExam < 0 || exam.secondExam > 15) {
        toast({
          title: 'خطأ في ' + subject?.name,
          description: 'علامة المذكرة الثانية يجب أن تكون بين 0 و 15',
          variant: 'destructive',
        })
        return false
      }
      if (exam.hasPractical) {
        if (exam.practicalExam === undefined || exam.practicalExam < 0 || exam.practicalExam > 20) {
          toast({
            title: 'خطأ في ' + subject?.name,
            description: 'علامة الفحص العملي يجب أن تكون بين 0 و 20',
            variant: 'destructive',
          })
          return false
        }
      }
      if (exam.finalExam < 0 || exam.finalExam > 50) {
        toast({
          title: 'خطأ في ' + subject?.name,
          description: 'علامة الفحص النهائي يجب أن تكون بين 0 و 50',
          variant: 'destructive',
        })
        return false
      }
    }
    return true
  }

  const handleCalculate = () => {
    if (!validateExams()) return

    const results: SubjectResult[] = exams.map((exam, index) => {
      const subjectId = selectedSubjectIds[index]
      const subject = subjectsData.find(s => s.id === subjectId)
      const totalScore = calculateSubjectScore(exam)
      const passed = totalScore >= 50
      const gpa = calculateSubjectGPA(totalScore)
      const unlockedSubjects = getUnlockedSubjectsForSubject(subjectId)

      return {
        id: subjectId,
        name: subject?.name || `المادة ${subjectId}`,
        totalScore,
        percentage: totalScore,
        passed,
        gpa,
        unlockedSubjects,
      }
    })

    setSubjectResults(results)
    setCurrentStep('results')

    toast({
      title: 'تم الحساب بنجاح',
      description: 'تم حساب نتائج المواد',
    })
  }

  const handleReset = () => {
    setCurrentStep('welcome')
    setSelectedSubjectIds([])
    setExams([])
    setSubjectResults([])
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 dark:border-slate-800/50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50">
        <div className="container mx-auto px-4 py-5">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-3 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-2xl shadow-xl shadow-blue-500/20"
            >
              <GraduationCap className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                جامعة قرطبة الخاصة
              </h1>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                نظام حساب المعدل – كلية الهندسة المعلوماتية
              </p>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Step 1: Welcome */}
            {currentStep === 'welcome' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-2 border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-2xl">
                  <CardHeader className="text-center pb-10 space-y-6 bg-gradient-to-br from-blue-50/80 via-purple-50/80 dark:from-blue-950/50 dark:via-purple-950/50 dark:to-indigo-950/50 backdrop-blur-sm">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: 'spring', duration: 0.8 }}
                      className="inline-flex items-center justify-center p-6 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-3xl shadow-2xl shadow-purple-500/30"
                    >
                      <Calculator className="w-16 h-16 text-white" />
                    </motion.div>
                    <div className="space-y-3">
                      <CardTitle className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                        نظام حساب المعدل
                      </CardTitle>
                      <CardDescription className="text-xl text-slate-600 dark:text-slate-400 font-medium">
                        كلية الهندسة المعلوماتية – جامعة قرطبة الخاصة
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-10 pb-10 space-y-10">
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200">
                        مرحباً بك في نظام حساب المعدل 🎓
                      </h3>
                      <div className="grid gap-6 md:grid-cols-3">
                        {[
                          {
                            icon: <Calculator className="w-10 h-10" />,
                            title: 'حساب المعدل المئوي',
                            description: 'احسب معدلك المئوي بدقة عالية',
                            gradient: 'from-blue-500 to-cyan-500'
                          },
                          {
                            icon: <Award className="w-10 h-10" />,
                            title: 'حساب المعدل النقطي',
                            description: 'احسب معدلك النقطي (مثل Learnata)',
                            gradient: 'from-purple-500 to-pink-500'
                          },
                          {
                            icon: <BookOpen className="w-10 h-10" />,
                            title: 'نظام فتح المواد',
                            description: 'اعرف المواد التي تفتحها كل مادة ناجحة',
                            gradient: 'from-indigo-500 to-purple-500'
                          },
                          {
                            icon: <Sparkles className="w-10 h-10" />,
                            title: 'تصميم احترافي',
                            description: 'واجهة مستخدم حديثة وجذابة',
                            gradient: 'from-blue-600 via-purple-600 to-indigo-600'
                          },
                        ].map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 + 0.3 }}
                            className="text-center space-y-3"
                          >
                            <div className={`inline-flex items-center justify-center p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl shadow-lg mb-2`}>
                              <div className="text-white mb-2">{feature.icon}</div>
                              <h4 className="text-lg font-bold text-white">{feature.title}</h4>
                              <p className="text-sm text-white/90">{feature.description}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-center pt-8">
                      <Button
                        onClick={handleStartExperience}
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white px-12 py-4 text-lg shadow-xl"
                      >
                        ابدأ الآن
                        <ChevronRight className="mr-2 h-5 w-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 2: Select Subjects */}
            {currentStep === 'select-subjects' && (
              <motion.div
                key="select-subjects"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-2 border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-2xl shadow-blue-500/10">
                  <CardHeader className="pb-6 bg-gradient-to-br from-blue-50/80 via-purple-50/80 dark:from-blue-950/50 dark:via-purple-950/50 backdrop-blur-sm">
                    <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                      اختر المواد التي تريد حسابها
                    </CardTitle>
                    <CardDescription className="text-base text-slate-600 dark:text-slate-400 mt-2">
                      يمكنك اختيار حتى 7 مواد • المواد متاحة حسب الخطة الدراسية
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 pb-8 space-y-6">
                    <div className="mb-4 flex items-center justify-between">
                      <Badge variant="outline" className="text-base px-3 py-1">
                        المواد المختارة: {selectedSubjectIds.length} / 7
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedSubjectIds([])}
                        disabled={selectedSubjectIds.length === 0}
                      >
                        إلغاء الاختيار
                      </Button>
                    </div>
                    <ScrollArea className="max-h-96 overflow-y-auto">
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 p-2">
                        {subjectsData.map((subject) => (
                          <motion.div
                            key={subject.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.2 }}
                            className="cursor-pointer"
                          >
                            <div className="flex items-start space-x-3 p-4 bg-white dark:bg-slate-800 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:shadow-lg transition-all">
                              <Checkbox
                                id={`subject-${subject.id}`}
                                checked={selectedSubjectIds.includes(subject.id)}
                                onCheckedChange={() => handleSubjectToggle(subject.id)}
                                className="mt-1"
                              />
                              <div className="flex-1">
                                <div className="font-medium text-slate-800 dark:text-slate-200">{subject.name}</div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </ScrollArea>
                    <div className="flex justify-center pt-6">
                      <Button
                        onClick={handleSubjectsSubmit}
                        disabled={selectedSubjectIds.length === 0}
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white px-12 py-4 text-lg shadow-xl"
                      >
                        التالي: إدخال العلامات
                        <ChevronRight className="mr-2 h-5 w-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 3: Enter Grades */}
            {currentStep === 'enter-grades' && (
              <motion.div
                key="enter-grades"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-2 border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-2xl shadow-blue-500/10">
                  <CardHeader className="pb-6 bg-gradient-to-br from-blue-50/80 via-purple-50/80 dark:from-blue-950/50 dark:via-purple-950/50 backdrop-blur-sm">
                    <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                      أدخل علامات المواد
                    </CardTitle>
                    <CardDescription className="text-base text-slate-600 dark:text-slate-400 mt-2">
                      النظام يحسب المعدل المئوي والنقطي (مثل Learnata) • تأكد من صحة العلامات
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 pb-8 space-y-6">
                    <div className="space-y-4">
                      {exams.map((exam, index) => {
                        const subjectId = selectedSubjectIds[index]
                        const subject = subjectsData.find(s => s.id === subjectId)
                        return (
                          <div key={subjectId} className="border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6 bg-white dark:bg-slate-800 space-y-4">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                                {subject?.name}
                              </h3>
                              <Badge variant={exam.firstExam > 0 || exam.secondExam > 0 ? 'default' : 'outline'} className="font-medium">
                                {exam.firstExam > 0 || exam.secondExam > 0 ? 'مذكرات مكتملة' : 'لم تكتمل'}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">المذكرة الأولى (0-15)</label>
                                <Input
                                  type="number"
                                  min={0}
                                  max={15}
                                  value={exam.firstExam}
                                  onChange={(e) => handleExamChange(index, 'firstExam', parseFloat(e.target.value))}
                                  className="text-center"
                                />
                              </div>
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">المذكرة الثانية (0-15)</label>
                                <Input
                                  type="number"
                                  min={0}
                                  max={15}
                                  value={exam.secondExam}
                                  onChange={(e) => handleExamChange(index, 'secondExam', parseFloat(e.target.value))}
                                  className="text-center"
                                />
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">فحص عملي</label>
                                  <Switch
                                    checked={exam.hasPractical}
                                    onCheckedChange={(checked) => handleExamChange(index, 'hasPractical', checked)}
                                    className="mt-1"
                                  />
                                </div>
                              </div>
                              {exam.hasPractical && (
                                <div className="space-y-2">
                                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">الفحص العملي (0-20)</label>
                                  <Input
                                    type="number"
                                    min={0}
                                    max={20}
                                    value={exam.practicalExam}
                                    onChange={(e) => handleExamChange(index, 'practicalExam', parseFloat(e.target.value))}
                                    className="text-center"
                                  />
                                </div>
                              )}
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">الفحص النهائي (0-50)</label>
                                <Input
                                  type="number"
                                  min={0}
                                  max={50}
                                  value={exam.finalExam}
                                  onChange={(e) => handleExamChange(index, 'finalExam', parseFloat(e.target.value))}
                                  className="text-center"
                                />
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <div className="flex justify-center pt-6 space-x-4">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentStep('select-subjects')}
                        size="lg"
                        className="px-8 py-4 text-lg"
                      >
                        السابق
                      </Button>
                      <Button
                        onClick={handleCalculate}
                        size="lg"
                        className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white px-12 py-4 text-lg shadow-xl"
                      >
                        احسب المعدل
                        <Calculator className="mr-2 h-5 w-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 4: Results */}
            {currentStep === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-6">
                  {/* Overall GPA Card */}
                  <Card className="border-2 border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-2xl">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-center space-y-4">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', duration: 0.6 }}
                          className="text-center"
                        >
                          <div className={`inline-flex items-center justify-center p-8 bg-gradient-to-br ${getGradeMessage(calculateOverallGPA(subjectResults)).bgGradient} rounded-3xl shadow-2xl`}>
                            <div className="text-white mb-3">{getGradeMessage(calculateOverallGPA(subjectResults)).icon}</div>
                            <div className="text-white space-y-2">
                              <div className="text-4xl font-bold text-white">
                                {calculateOverallGPA(subjectResults).percentage.toFixed(1)}%
                              </div>
                              <div className="text-2xl font-bold text-white">
                                {calculateOverallGPA(subjectResults).gpa.toFixed(2)}
                              </div>
                              <div className="text-lg text-white">
                                / 4.0
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                      <Alert className="mt-6">
                        <AlertDescription className="text-center text-lg text-slate-700 dark:text-slate-300 font-medium">
                          {getGradeMessage(calculateOverallGPA(subjectResults)).message}
                        </AlertDescription>
                      </Alert>
                    </CardContent>
                  </Card>

                  {/* Individual Subject Results */}
                  <div className="grid gap-6 md:grid-cols-2">
                    {subjectResults.map((result, index) => (
                      <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className={`border-2 ${result.passed ? 'border-green-500/50 dark:border-green-500/30' : 'border-red-500/50 dark:border-red-500/30'}`}>
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-200">
                                {result.name}
                              </CardTitle>
                              <Badge variant={result.passed ? 'default' : 'destructive'} className="text-base">
                                {result.passed ? <CheckCircle2 className="w-4 h-4 mr-1" /> : <XCircle className="w-4 h-4 mr-1" />}
                                {result.passed ? 'ناجح' : 'راسب'}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-4 space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-center">
                              <div className="space-y-1">
                                <div className="text-sm text-slate-600 dark:text-slate-400">المعدل المئوي</div>
                                <div className="text-3xl font-bold text-slate-800 dark:text-slate-200">
                                  {result.percentage.toFixed(1)}%
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-sm text-slate-600 dark:text-slate-400">المعدل النقطي</div>
                                <div className="text-3xl font-bold text-slate-800 dark:text-slate-200">
                                  {result.gpa.toFixed(2)}
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-sm text-slate-600 dark:text-slate-400">الحالة</div>
                                <div className={`text-lg font-bold ${result.passed ? 'text-green-600' : 'text-red-600'}`}>
                                  {result.passed ? 'ناجح' : 'راسب'}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                          {result.passed && result.unlockedSubjects.length > 0 && (
                            <div className="bg-blue-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 p-4">
                              <div className="flex items-start gap-2">
                                <Unlock className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">المواد التي تفتحها هذه المادة:</div>
                                  <div className="flex flex-wrap gap-2">
                                    {result.unlockedSubjects.map((subject, idx) => (
                                      <Badge key={idx} variant="secondary" className="text-base">
                                        {subject}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                          {result.passed && result.unlockedSubjects.length === 0 && (
                            <div className="bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 p-4">
                              <div className="flex items-center gap-2">
                                <Lock className="w-5 h-5 text-slate-400" />
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                  هذه المادة لا تفتح أي مواد أخرى
                                </div>
                              </div>
                            </div>
                          )}
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {/* Reset Button */}
                  <div className="flex justify-center pt-8">
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      size="lg"
                      className="px-12 py-4 text-lg"
                    >
                      بدء من جديد
                      <Sparkles className="mr-2 h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-slate-600 dark:text-slate-400 text-sm">
            © جميع الحقوق محفوظة 2026
          </div>
          <div className="text-slate-600 dark:text-slate-400 text-sm">
            تصميم : يوسف سلخو
          </div>
        </div>
      </footer>
    </div>
  )
}
