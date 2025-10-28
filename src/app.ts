//app.ts
import Express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import { rateLimiter } from './config/rate.limit';

// Inngest Job Handling
import { serve } from "inngest/express";
import { inngest } from "./config/inngest";
import { dailyReminder } from './jobs/dailyReminder';
import { sendEmailAlert } from './jobs/sendEmailAlert';

//Auth Routes
import SignUpRoute from './modules/auth/signup/signup.route';
import LoginRoute from './modules/auth/Login/login.route';

// Workspace Routes
import createWorkspace  from './modules/user/workspace/Create/create.route';
import readWorkspace  from './modules/user/workspace/Read/read.route';
import updateWorkspaceRoute  from './modules/user/workspace/Update/update.route';
import deleteWorkspace  from './modules/user/workspace/Delete/delete.route';

// Project Routes
import createProject from './modules/user/project/Create/create.route';
import readProject from './modules/user/project/Read/read.route';
import updateProject from './modules/user/project/Update/update.route';
import deleteProject from './modules/user/project/Delete/delete.route';

// Task Routes
import createTask from './modules/user/task/Create/create.route';
import readTask from './modules/user/task/Read/read.route';
import updateTask from './modules/user/task/Update/update.route';
import deleteTask from './modules/user/task/Delete/delete.route';

// Team Routes
import createTeam from './modules/user/team/Create/create.route';
import readTeam from './modules/user/team/Read/read.route';
import updateTeam from './modules/user/team/Update/update.route';
import deleteTeam from './modules/user/team/Delete/delete.route';

// Notifications Routes
import asReadNotificationRoute from './modules/notifications/AsRead/asRead.route';
import readNotificationRoute from './modules/notifications/Read/read.route';



//Create express app
const app = Express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));
app.use(rateLimiter)

// Body parsing middleware
app.use(Express.json({limit: '10mb'}));
app.use(Express.urlencoded({ extended: true }));

// Cookie parsing and compression middleware
app.use(cookieParser());
app.use(compression({ level: 6 }));

// ********** Register routes ********** //
// Create Account
app.use('/api/v1/auth', SignUpRoute);
// Log User In 
app.use('/api/v1/auth', LoginRoute);
// ************************************ //

// ********** Workspace Routes ********** //
app.use('/api/v1/workspace', createWorkspace);
app.use('/api/v1/workspace', readWorkspace);
app.use('/api/v1/workspace', updateWorkspaceRoute);
app.use('/api/v1/workspace', deleteWorkspace);
// ************************************* //

// ********** Project Routes ********** //
app.use('/api/v1/project', createProject);
app.use('/api/v1/project', readProject);
app.use('/api/v1/project', updateProject);
app.use('/api/v1/project', deleteProject);
// *********************************** //

// ********** Task Routes ********** //
app.use('/api/v1/task', createTask);
app.use('/api/v1/task', readTask);
app.use('/api/v1/task', updateTask);
app.use('/api/v1/task', deleteTask);
// *********************************** //

// ********** Team Routes ********** //
app.use('/api/v1/team', createTeam);
app.use('/api/v1/team', readTeam);
app.use('/api/v1/team', updateTeam);
app.use('/api/v1/team', deleteTeam);
// *********************************** //

// ********** Notifications Routes ********** //
app.use('/api/v1/notification', asReadNotificationRoute);
app.use('/api/v1/notification', readNotificationRoute);
// ****************************************** //

// Inngest webhook endpoint
app.use("/api/inngest", serve({ client: inngest, functions: [dailyReminder, sendEmailAlert] }));

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

export default app;