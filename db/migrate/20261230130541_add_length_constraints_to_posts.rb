# frozen_string_literal: true

class AddLengthConstraintsToPosts < ActiveRecord::Migration[8.0]
  def change
    add_check_constraint :posts, "length(title) <= 125", name: "title_max_length"
    add_check_constraint :posts, "length(description) <= 10000", name: "description_max_length"
  end
end
