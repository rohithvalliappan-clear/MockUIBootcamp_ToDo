import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getTodos, getAllTodos } from '../lib/api';
import { cn } from '../lib/utils';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, ArrowRight, ListTodo, Activity, CheckSquare } from 'lucide-react';

const PAGE_SIZE = 25;

export default function Home() {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    // Read skip from URL or default to 0
    const skip = parseInt(searchParams.get('skip') || '0', 10);

    const setSkip = (newSkipValue) => {
        let value = newSkipValue;
        if (typeof newSkipValue === 'function') {
            value = newSkipValue(skip);
        }
        setSearchParams({ skip: value.toString() });
    };

    // Fetch paginated data
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['todos', skip],
        queryFn: () => getTodos(PAGE_SIZE, skip),
        keepPreviousData: true,
    });

    // Fetch all data for stats
    const { data: allData } = useQuery({
        queryKey: ['allTodos'],
        queryFn: getAllTodos,
    });

    // Calculate Stats
    const totalTasks = allData?.total || 0;
    const completedTasks = allData?.todos.filter(t => t.completed).length || 0;
    const activeTasks = totalTasks - completedTasks;

    const handleNext = () => {
        if (data && skip + PAGE_SIZE < data.total) {
            setSkip(skip + PAGE_SIZE);
        }
    };

    const handlePrev = () => {
        setSkip(Math.max(0, skip - PAGE_SIZE));
    };

    const currentPage = Math.floor(skip / PAGE_SIZE) + 1;
    const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6 font-sans transition-colors duration-300 flex items-center justify-center">
            <div className="w-full max-w-5xl space-y-8">

                {/* Header & Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Title Card */}
                    <div className="col-span-1 md:col-span-1 bg-white dark:bg-slate-900/50 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
                        <h1 className="text-3xl font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400">
                            Task Master
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                            Centralized Work Hub
                        </p>
                    </div>

                    {/* Stat Cards */}
                    <div className="col-span-1 md:col-span-1 bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-3xl border border-indigo-100 dark:border-indigo-800/50 flex flex-col justify-center items-center text-center">
                        <div className="mb-2 p-2 bg-indigo-100 dark:bg-indigo-800 rounded-full text-indigo-600 dark:text-indigo-300">
                            <ListTodo className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-indigo-900 dark:text-indigo-100">{totalTasks}</span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600/70 dark:text-indigo-400">Total Tasks</span>
                    </div>

                    <div className="col-span-1 md:col-span-1 bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-800/50 flex flex-col justify-center items-center text-center">
                        <div className="mb-2 p-2 bg-emerald-100 dark:bg-emerald-800 rounded-full text-emerald-600 dark:text-emerald-300">
                            <CheckSquare className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">{completedTasks}</span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600/70 dark:text-emerald-400">Completed</span>
                    </div>

                    <div className="col-span-1 md:col-span-1 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-3xl border border-amber-100 dark:border-amber-800/50 flex flex-col justify-center items-center text-center">
                        <div className="mb-2 p-2 bg-amber-100 dark:bg-amber-800 rounded-full text-amber-600 dark:text-amber-300">
                            <Activity className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-amber-900 dark:text-amber-100">{activeTasks}</span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-amber-600/70 dark:text-amber-400">Active</span>
                    </div>
                </div>

                {/* Table Content */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden backdrop-blur-sm relative">

                    {isError ? (
                        <div className="p-12 text-center text-rose-500">
                            <p className="text-xl font-semibold">Error loading tasks</p>
                            <p className="text-sm mt-2 opacity-80">{error.message}</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                                        <th className="p-5 text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase">S.No</th>
                                        <th className="p-5 text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase">Status</th>
                                        <th className="p-5 text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase w-3/5">Task Name</th>
                                        <th className="p-5 text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {isLoading
                                        ? Array.from({ length: 5 }).map((_, i) => (
                                            <tr key={i} className="animate-pulse">
                                                <td className="p-5"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-8"></div></td>
                                                <td className="p-5"><div className="h-6 w-6 bg-slate-200 dark:bg-slate-800 rounded-full"></div></td>
                                                <td className="p-5"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div></td>
                                                <td className="p-5 text-right"><div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-20 ml-auto"></div></td>
                                            </tr>
                                        ))
                                        : data?.todos.map((todo, index) => (
                                            <tr
                                                key={todo.id}
                                                onClick={() => navigate(`/todo/${todo.id}`)}
                                                className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-200 cursor-pointer"
                                            >
                                                <td className="p-5 text-slate-400 dark:text-slate-500 font-mono text-sm">#{skip + index + 1}</td>
                                                <td className="p-5">
                                                    {todo.completed ? (
                                                        <div className="inline-flex items-center justify-center p-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full">
                                                            <CheckCircle2 className="w-4 h-4" />
                                                        </div>
                                                    ) : (
                                                        <div className="inline-flex items-center justify-center p-1 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-full">
                                                            <Circle className="w-4 h-4" />
                                                        </div>
                                                    )}
                                                </td>
                                                <td className={cn("p-5 text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors", todo.completed && "line-through text-slate-400 dark:text-slate-600")}>
                                                    {todo.todo}
                                                </td>
                                                <td className="p-5 text-right">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            navigate(`/todo/${todo.id}`);
                                                        }}
                                                        className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-500 dark:hover:border-indigo-400 dark:hover:text-indigo-400 transition-all shadow-sm group-hover:shadow-indigo-500/10 flex items-center gap-1 ml-auto"
                                                    >
                                                        Details <ArrowRight className="w-3 h-3" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Pagination Footer */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <button
                            onClick={handlePrev}
                            disabled={skip === 0 || isLoading}
                            className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-slate-600 dark:text-slate-400 text-sm font-medium"
                        >
                            <ChevronLeft className="w-4 h-4" /> Prev
                        </button>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            Page <span className="text-slate-900 dark:text-slate-100">{currentPage}</span> / {totalPages}
                        </span>
                        <button
                            onClick={handleNext}
                            disabled={!data || skip + PAGE_SIZE >= data.total || isLoading}
                            className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-slate-600 dark:text-slate-400 text-sm font-medium"
                        >
                            Next <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
