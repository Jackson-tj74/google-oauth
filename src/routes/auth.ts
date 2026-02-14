import { NextFunction, Request, Response, Router } from "express";
import passport from "passport";

const router = Router();

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/auth/failure",
    successRedirect: "/auth/profile",
  })
);

router.get("/failure", (req: Request, res: Response) => {
  res.send("authentication failed");
});

router.get("/profile", ensureAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  res.send(`
        <html>
    <body>
      <h1>Profile</h1>

      <p>Name: ${user.name}</p>
      <p>Email: ${user.email || "No email"}</p>

      <img 
        src="${user.picture}" 
        referrerpolicy="no-referrer" 
        alt="profile picture" 
        style="border-radius: 50%; width:150px; height:150px;"
      />

      <p><a href="/auth/logout">Logout</a></p>
    </body>
  </html>
        
        `);

});

router.get("/logout", (req: Request, res: Response, next: NextFunction) => {
    req.logout((err) => {
        if (err) return next(err);
        req.session.destroy((err1) => {
            res.clearCookie("connect.sid");
            res.redirect("/");
        })
    })
    
})


function ensureAuth(req: Request, res: Response, next: NextFunction) {
  if ((req as any).isAuthenticated && (req as any).isAuthenticated()) {
    return next();
  }
  res.redirect("/auth/google");
}

export default router;