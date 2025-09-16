<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    /**
     * عرض كل المستخدمين
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $query = User::with('orders');

            // فلترة حسب الدور
            if ($request->has('role')) {
                $query->where('role', $request->role);
            }

            // البحث بالاسم أو البريد الإلكتروني
            if ($request->has('search')) {
                $search = $request->search;
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
                });
            }

            $users = $query->paginate($request->get('per_page', 15));

            return response()->json([
                'success' => true,
                'data' => $users,
                'message' => 'تم جلب المستخدمين بنجاح'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ في جلب المستخدمين',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * إضافة مستخدم جديد
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:users,email',
                'password' => 'required|string|min:6',
                'role' => 'sometimes|in:user,admin'
            ]);

            $validated['password'] = bcrypt($validated['password']);
            $validated['role'] = $validated['role'] ?? 'user';

            $user = User::create($validated);

            return response()->json([
                'success' => true,
                'data' => $user,
                'message' => 'تم إنشاء المستخدم بنجاح'
            ], 201);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'بيانات غير صحيحة',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ في إنشاء المستخدم',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * عرض مستخدم محدد
     */
    public function show(User $user): JsonResponse
    {
        try {
            return response()->json([
                'success' => true,
                'data' => $user->load('orders'),
                'message' => 'تم جلب المستخدم بنجاح'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ في جلب المستخدم',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * تحديث مستخدم
     */
    public function update(Request $request, User $user): JsonResponse
    {
        try {
            $validated = $request->validate([
                'name' => 'sometimes|string|max:255',
                'email' => 'sometimes|email|unique:users,email,' . $user->id,
                'password' => 'sometimes|string|min:6',
                'role' => 'sometimes|in:user,admin',
                'is_active' => 'sometimes|boolean'
            ]);

            if (isset($validated['password'])) {
                $validated['password'] = bcrypt($validated['password']);
            }

            $user->update($validated);

            return response()->json([
                'success' => true,
                'data' => $user->fresh(),
                'message' => 'تم تحديث المستخدم بنجاح'
            ]);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'بيانات غير صحيحة',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ في تحديث المستخدم',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * حذف مستخدم
     */
    public function destroy(User $user): JsonResponse
    {
        try {
            // منع حذف المدير الرئيسي
            if ($user->role === 'admin' && $user->id === 1) {
                return response()->json([
                    'success' => false,
                    'message' => 'لا يمكن حذف المدير الرئيسي'
                ], 400);
            }

            $user->delete();

            return response()->json([
                'success' => true,
                'message' => 'تم حذف المستخدم بنجاح'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ في حذف المستخدم',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * إرسال إشعار للمستخدم
     */
    public function sendNotification(Request $request, $userId): JsonResponse
    {
        try {
            $validated = $request->validate([
                'message' => 'required|string|max:500'
            ]);

            $user = User::findOrFail($userId);

            // هنا يمكن إضافة منطق إرسال الإشعار الفعلي
            // مثل إرسال بريد إلكتروني أو push notification
            // لكن الآن سنقوم بحفظ الإشعار في قاعدة البيانات أو log

            \Log::info("إشعار للمستخدم {$user->name}: {$validated['message']}");

            return response()->json([
                'success' => true,
                'message' => 'تم إرسال الإشعار بنجاح'
            ]);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'بيانات غير صحيحة',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'حدث خطأ في إرسال الإشعار',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
