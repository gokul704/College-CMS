# Supabase Database Setup for College Management System

This document outlines the required database tables and schema for the College Management System's Student Enrollment functionality.

## Core Tables for Student Enrollment

### 1. users
Stores all user accounts with role-based access control.

```sql
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'student', 'faculty')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. students
Extended profile information for student users.

```sql
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  student_id VARCHAR(20) UNIQUE NOT NULL,
  date_of_birth DATE,
  phone VARCHAR(20),
  address TEXT,
  emergency_contact_name VARCHAR(100),
  emergency_contact_phone VARCHAR(20),
  enrollment_date DATE DEFAULT NOW(),
  graduation_date DATE,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'graduated', 'suspended')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. departments
Academic departments within the college.

```sql
CREATE TABLE departments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(10) UNIQUE NOT NULL,
  description TEXT,
  head_of_department_id UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. programs
Academic programs (degrees, certificates, etc.).

```sql
CREATE TABLE programs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(10) UNIQUE NOT NULL,
  department_id UUID REFERENCES departments(id),
  degree_type VARCHAR(20) NOT NULL CHECK (degree_type IN ('bachelor', 'master', 'doctorate', 'certificate')),
  duration_years INTEGER NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. courses
Individual courses offered by departments.

```sql
CREATE TABLE courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code VARCHAR(10) UNIQUE NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  credits INTEGER NOT NULL DEFAULT 3,
  department_id UUID REFERENCES departments(id),
  prerequisites TEXT[], -- Array of course codes
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 6. enrollments
Student enrollment records for specific programs.

```sql
CREATE TABLE enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  program_id UUID REFERENCES programs(id),
  enrollment_date DATE DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'withdrawn', 'suspended')),
  academic_year VARCHAR(9) NOT NULL, -- Format: 2024-2025
  semester INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 8),
  gpa DECIMAL(3,2) DEFAULT 0.00,
  total_credits_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 7. course_offerings
Specific instances of courses offered in a semester.

```sql
CREATE TABLE course_offerings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  faculty_id UUID REFERENCES users(id),
  academic_year VARCHAR(9) NOT NULL,
  semester INTEGER NOT NULL,
  section VARCHAR(5) NOT NULL,
  max_students INTEGER NOT NULL DEFAULT 30,
  current_enrollment INTEGER DEFAULT 0,
  schedule JSONB, -- Store class schedule as JSON
  room VARCHAR(20),
  status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'ongoing', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 8. course_registrations
Student registrations for specific course offerings.

```sql
CREATE TABLE course_registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  course_offering_id UUID REFERENCES course_offerings(id) ON DELETE CASCADE,
  registration_date DATE DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'registered' CHECK (status IN ('registered', 'dropped', 'completed', 'failed')),
  grade DECIMAL(3,2), -- Final grade (0.00 - 100.00)
  attendance_percentage DECIMAL(5,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(student_id, course_offering_id)
);
```

### 9. attendance_records
Detailed attendance tracking for each course.

```sql
CREATE TABLE attendance_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_registration_id UUID REFERENCES course_registrations(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status VARCHAR(10) NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
  marked_by UUID REFERENCES users(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(course_registration_id, date)
);
```

### 10. grades
Grade book for assignments, exams, and assessments.

```sql
CREATE TABLE grades (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_registration_id UUID REFERENCES course_registrations(id) ON DELETE CASCADE,
  assignment_type VARCHAR(20) NOT NULL CHECK (assignment_type IN ('assignment', 'quiz', 'midterm', 'final', 'project', 'participation')),
  title VARCHAR(100) NOT NULL,
  max_points DECIMAL(5,2) NOT NULL,
  points_earned DECIMAL(5,2) NOT NULL,
  weight DECIMAL(3,2) NOT NULL, -- Percentage weight in final grade
  graded_date DATE,
  graded_by UUID REFERENCES users(id),
  feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Indexes for Performance

```sql
-- User authentication indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Student-related indexes
CREATE INDEX idx_students_user_id ON students(user_id);
CREATE INDEX idx_students_student_id ON students(student_id);

-- Enrollment indexes
CREATE INDEX idx_enrollments_student_id ON enrollments(student_id);
CREATE INDEX idx_enrollments_program_id ON enrollments(program_id);
CREATE INDEX idx_enrollments_academic_year ON enrollments(academic_year);

-- Course registration indexes
CREATE INDEX idx_course_registrations_student_id ON course_registrations(student_id);
CREATE INDEX idx_course_registrations_course_offering_id ON course_registrations(course_offering_id);

-- Attendance indexes
CREATE INDEX idx_attendance_records_registration_id ON attendance_records(course_registration_id);
CREATE INDEX idx_attendance_records_date ON attendance_records(date);

-- Grade indexes
CREATE INDEX idx_grades_registration_id ON grades(course_registration_id);
CREATE INDEX idx_grades_assignment_type ON grades(assignment_type);
```

## Row Level Security (RLS) Policies

Enable RLS on all tables and add policies for role-based access:

```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;

-- Example policy for students to view their own data
CREATE POLICY "Students can view their own enrollments" ON enrollments
  FOR SELECT USING (
    auth.jwt() ->> 'role' = 'student' AND 
    student_id = (SELECT id FROM students WHERE user_id = auth.uid())
  );

-- Example policy for faculty to view course registrations
CREATE POLICY "Faculty can view their course registrations" ON course_registrations
  FOR SELECT USING (
    auth.jwt() ->> 'role' = 'faculty' AND 
    course_offering_id IN (
      SELECT id FROM course_offerings WHERE faculty_id = auth.uid()
    )
  );
```

## Next Steps

1. Create these tables in your Supabase dashboard
2. Set up authentication with custom claims for roles
3. Configure Row Level Security policies
4. Create necessary views for complex queries
5. Set up database functions for common operations
6. Add triggers for data validation and cascading updates

## Additional Considerations

- Add audit logging for sensitive operations
- Implement soft deletes for historical data
- Consider adding file storage for documents and assignments
- Set up database backups and point-in-time recovery
- Monitor database performance and optimize queries as needed
