DROP POLICY IF EXISTS biens_select_commercial_all ON public.biens;
DROP POLICY IF EXISTS biens_select_wide_roles ON public.biens;

CREATE POLICY biens_select_all_staff ON public.biens
  FOR SELECT TO authenticated
  USING (public.is_staff_actif());