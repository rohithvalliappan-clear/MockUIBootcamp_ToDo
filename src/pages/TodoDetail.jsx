import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTodo } from '../lib/api';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

export default function TodoDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const currentId = parseInt(id, 10);

    const { data: todo, isLoading, isError, error } = useQuery({
        queryKey: ['todo', currentId],
        queryFn: () => getTodo(currentId),
        enabled: !!currentId,
    });

    const handlePrev = () => {
        if (currentId > 1) {
            navigate(`/todo/${currentId - 1}`);
        }
    };

    const handleNext = () => {
        // Assuming a reasonable max ID or check against total if available, 
        // but for simple nav we just increment. 
        // The dummyjson todos go up to 150/254 usually.
        navigate(`/todo/${currentId + 1}`);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex items-center justify-center p-6 font-sans transition-colors duration-300">

            <div className="w-full max-w-2xl">
                <button
                    onClick={() => navigate('/')}
                    className="mb-8 flex items-center gap-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors font-medium"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </button>

                {isLoading ? (
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-12 animate-pulse space-y-4">
                        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mx-auto"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mx-auto"></div>
                        <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-2xl w-full mt-8"></div>
                    </div>
                ) : isError ? (
                    <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900 rounded-3xl p-8 text-center text-red-600 dark:text-red-400">
                        <p>Task not found or error occurred.</p>
                        <p className="text-sm opacity-70 mt-2">{error.message}</p>
                    </div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700 relative">

                        {/* Background Decorative Gradient */}
                        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>

                        <div className="p-10">
                            <div className="flex justify-between items-start mb-6">
                                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                                    Task ID: {todo.id}
                                </span>
                                <div className={cn(
                                    "flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold",
                                    todo.completed
                                        ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                                        : "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                                )}>
                                    {todo.completed ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                    {todo.completed ? "Completed" : "Pending"}
                                </div>
                            </div>

                            <h2 className={cn(
                                "text-3xl font-bold leading-tight mb-4",
                                todo.completed && "text-gray-400 line-through decoration-2 decoration-gray-300 dark:decoration-gray-600"
                            )}>
                                {todo.todo}
                            </h2>

                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-lg">
                                This is a sample description for the task. In a real application, there would be more detailed notes here about what needs to be done.
                            </p>

                            <div className="mt-8 flex gap-4 border-t border-gray-100 dark:border-gray-700 pt-8">
                                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                    <Calendar className="w-4 h-4" />
                                    <span>Created: Today</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                    <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                                    <span>User: {todo.userId}</span>
                                </div>
                            </div>

                        </div>

                        {/* Navigation Footer */}
                        <div className="bg-gray-50 dark:bg-gray-700/30 p-4 border-t border-gray-100 dark:border-gray-700 flex justify-between">
                            <button
                                onClick={handlePrev}
                                disabled={currentId <= 1}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl hover:bg-white dark:hover:bg-gray-700 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 dark:text-gray-300 font-medium"
                            >
                                <ArrowLeft className="w-5 h-5" /> Previous Task
                            </button>
                            <button
                                onClick={handleNext}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all font-medium"
                            >
                                Next Task <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
