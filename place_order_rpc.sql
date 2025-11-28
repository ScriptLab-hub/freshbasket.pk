-- RPC to place an order atomically
create or replace function place_order(
  order_items jsonb,
  total_amount numeric,
  shipping_address jsonb,
  payment_method text
) returns bigint
language plpgsql
security definer
as $$
declare
  new_order_id bigint;
  item jsonb;
  product_record record;
begin
  -- Create the order
  insert into orders (user_id, total_amount, shipping_address, payment_method)
  values (auth.uid(), total_amount, shipping_address, payment_method)
  returning id into new_order_id;

  -- Process each item
  for item in select * from jsonb_array_elements(order_items)
  loop
    -- Check stock
    select * into product_record from products where id = (item->>'id')::bigint;
    
    if product_record.stock_quantity < (item->>'quantity')::int then
      raise exception 'Insufficient stock for product %', product_record.name;
    end if;

    -- Deduct stock
    update products
    set stock_quantity = stock_quantity - (item->>'quantity')::int
    where id = (item->>'id')::bigint;

    -- Insert order item
    insert into order_items (order_id, product_id, quantity, price_at_purchase)
    values (new_order_id, (item->>'id')::bigint, (item->>'quantity')::int, (item->>'price')::numeric);
  end loop;

  return new_order_id;
end;
$$;
